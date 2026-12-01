import type { CDPSession } from 'playwright';
import type { BrowserCommandContext } from 'vitest/node';

import { listLibraryDeclarations } from '#node-scripts/list_library_declarations.ts';
import type { MatchedStyles } from '#node-scripts/matched_styles_types.ts';
import {
	getStoryCdpSession,
	readAttribute,
	readTesterDocument,
	StoryCdpSessionError,
	type CdpDomNode,
} from '#node-scripts/story_cdp_session.ts';
import { readForcedDocumentNodeId } from '#node-scripts/story_pseudo_state_session.ts';
import {
	CHECK_ID_ATTRIBUTE,
	type LibraryDeclaration,
} from '#node-scripts/style_check_types.ts';

const MATCH_BATCH_SIZE = 32;
const MISSING_NODE_MESSAGE = 'Could not find node with given id';

function collectCheckedNodes(
	node: Readonly<CdpDomNode>,
	nodeIdByCheckId: Map<number, number>
): void {
	const checkId = readAttribute(node, CHECK_ID_ATTRIBUTE);
	if (checkId !== undefined) nodeIdByCheckId.set(Number(checkId), node.nodeId);
	for (const child of node.children ?? []) {
		collectCheckedNodes(child, nodeIdByCheckId);
	}
	if (node.contentDocument) {
		collectCheckedNodes(node.contentDocument, nodeIdByCheckId);
	}
}

async function listCheckedNodesInForcedDocument(
	session: CDPSession,
	documentNodeId: number
): Promise<Map<number, number>> {
	const { nodeIds } = await session.send('DOM.querySelectorAll', {
		nodeId: documentNodeId,
		selector: `[${CHECK_ID_ATTRIBUTE}]`,
	});
	const entries = await Promise.all(
		nodeIds.map(async (nodeId) => {
			const { attributes } = await session.send('DOM.getAttributes', {
				nodeId,
			});
			const checkId = readAttribute(
				{ nodeId, nodeName: '', attributes },
				CHECK_ID_ATTRIBUTE
			);
			return [Number(checkId), nodeId] as const;
		})
	);
	return new Map(entries);
}

/** The tagged elements, by check id. While a pseudo-class is forced the document is not read again: that would drop the forced state. */
async function listCheckedNodes(
	session: CDPSession
): Promise<Map<number, number>> {
	const forcedDocumentNodeId = readForcedDocumentNodeId(session);
	if (forcedDocumentNodeId !== undefined) {
		return listCheckedNodesInForcedDocument(session, forcedDocumentNodeId);
	}
	const nodeIdByCheckId = new Map<number, number>();
	collectCheckedNodes(await readTesterDocument(session), nodeIdByCheckId);
	return nodeIdByCheckId;
}

async function readMatchedStyles(
	session: CDPSession,
	nodeId: number
): Promise<MatchedStyles | undefined> {
	try {
		return await session.send('CSS.getMatchedStylesForNode', { nodeId });
	} catch (error: unknown) {
		const isMissingNode =
			error instanceof Error && error.message.includes(MISSING_NODE_MESSAGE);
		if (isMissingNode) return undefined;
		throw error;
	}
}

async function listElementDeclarations(
	session: CDPSession,
	libraryStyleSheetIds: ReadonlySet<string>,
	elementId: number,
	nodeId: number
): Promise<LibraryDeclaration[]> {
	const matchedStyles = await readMatchedStyles(session, nodeId);
	if (!matchedStyles) return [];
	return listLibraryDeclarations(
		elementId,
		matchedStyles,
		libraryStyleSheetIds
	);
}

/**
 * The declarations of the library's stylesheet that apply to each element the
 * page tagged with `data-ms-check-id`, read from the browser's own matching
 * (`CSS.getMatchedStylesForNode`). An element removed since it was tagged is
 * skipped.
 */
export async function readStoryLibraryDeclarations(
	context: BrowserCommandContext
): Promise<LibraryDeclaration[]> {
	const { session, listLibraryStyleSheetIds } =
		await getStoryCdpSession(context);
	const libraryStyleSheetIds = await listLibraryStyleSheetIds();
	if (libraryStyleSheetIds.size === 0) {
		throw new StoryCdpSessionError(
			'The library stylesheet is not in the page: run with MS_STORY_CSS=dist after a library build'
		);
	}
	const nodeIdByCheckId = await listCheckedNodes(session);
	const checkedNodes = Array.from(nodeIdByCheckId);
	const batches = Array.from(
		{ length: Math.ceil(checkedNodes.length / MATCH_BATCH_SIZE) },
		(_, batchIndex) =>
			checkedNodes.slice(
				batchIndex * MATCH_BATCH_SIZE,
				(batchIndex + 1) * MATCH_BATCH_SIZE
			)
	);
	const declarations = await batches.reduce<Promise<LibraryDeclaration[]>>(
		async (previous, batch) => {
			const batchDeclarations = await Promise.all(
				batch.map(([elementId, nodeId]) =>
					listElementDeclarations(
						session,
						libraryStyleSheetIds,
						elementId,
						nodeId
					)
				)
			);
			return [...(await previous), ...batchDeclarations.flat()];
		},
		Promise.resolve([])
	);
	return declarations;
}
