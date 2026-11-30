import type { CDPSession, Page } from 'playwright';
import type { BrowserCommandContext } from 'vitest/node';

import type { ForcedState } from '#node-scripts/style_snapshot_types.ts';

type CdpDomNode = {
	readonly nodeId: number;
	readonly nodeName: string;
	readonly attributes?: readonly string[];
	readonly children?: readonly CdpDomNode[];
	readonly contentDocument?: CdpDomNode;
};

const TESTER_IFRAME_NAME = 'vitest-iframe';
const ALL_ELEMENTS_SELECTOR = '*';

const sessionsByPage = new WeakMap<Page, CDPSession>();
const forcedNodeIdsBySession = new WeakMap<CDPSession, number[]>();

class StoryPseudoStateError extends Error {
	readonly code = 'E_STORY_PSEUDO_STATE';
}

async function getSession(context: BrowserCommandContext): Promise<CDPSession> {
	const cachedSession = sessionsByPage.get(context.page);
	if (cachedSession) return cachedSession;
	const session = await context.page.context().newCDPSession(context.page);
	await session.send('DOM.enable');
	await session.send('CSS.enable');
	sessionsByPage.set(context.page, session);
	return session;
}

function isTesterIframe(node: CdpDomNode): boolean {
	if (node.nodeName !== 'IFRAME') return false;
	const nameIndex = node.attributes?.indexOf('name') ?? -1;
	return (
		nameIndex !== -1 && node.attributes?.[nameIndex + 1] === TESTER_IFRAME_NAME
	);
}

function findTesterDocument(node: CdpDomNode): CdpDomNode | undefined {
	if (isTesterIframe(node)) return node.contentDocument;
	const childNodes = [...(node.children ?? [])];
	if (node.contentDocument) childNodes.push(node.contentDocument);
	for (const childNode of childNodes) {
		const testerDocument = findTesterDocument(childNode);
		if (testerDocument) return testerDocument;
	}
	return undefined;
}

async function listStoryElementNodeIds(session: CDPSession): Promise<number[]> {
	const { root } = await session.send('DOM.getDocument', {
		depth: -1,
		pierce: true,
	});
	const testerDocument = findTesterDocument(root);
	if (!testerDocument) {
		throw new StoryPseudoStateError(
			`Tester iframe named ${TESTER_IFRAME_NAME} not found in the page`
		);
	}
	const { nodeIds } = await session.send('DOM.querySelectorAll', {
		nodeId: testerDocument.nodeId,
		selector: ALL_ELEMENTS_SELECTOR,
	});
	return nodeIds;
}

const MISSING_NODE_MESSAGE = 'Could not find node with given id';

function isMissingNodeError(error: unknown): boolean {
	return error instanceof Error && error.message.includes(MISSING_NODE_MESSAGE);
}

/** A node removed since it was listed (a toast that auto-dismissed, a closed menu) is skipped; any other error is rethrown. */
async function setForcedPseudoClassesOnNode(
	session: CDPSession,
	nodeId: number,
	forcedPseudoClasses: string[]
): Promise<void> {
	await session
		.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses })
		.catch((error: unknown) => {
			if (!isMissingNodeError(error)) throw error;
		});
}

async function setForcedPseudoClasses(
	session: CDPSession,
	nodeIds: number[],
	forcedPseudoClasses: string[]
): Promise<void> {
	await Promise.all(
		nodeIds.map((nodeId) =>
			setForcedPseudoClassesOnNode(session, nodeId, forcedPseudoClasses)
		)
	);
}

export async function forcePseudoStateOnStory(
	context: BrowserCommandContext,
	state: ForcedState
): Promise<void> {
	const session = await getSession(context);
	await clearPseudoStatesOnStory(context);
	const nodeIds = await listStoryElementNodeIds(session);
	await setForcedPseudoClasses(session, nodeIds, [state]);
	forcedNodeIdsBySession.set(session, nodeIds);
}

export async function clearPseudoStatesOnStory(
	context: BrowserCommandContext
): Promise<void> {
	const session = await getSession(context);
	const forcedNodeIds = forcedNodeIdsBySession.get(session);
	if (!forcedNodeIds) return;
	forcedNodeIdsBySession.delete(session);
	await setForcedPseudoClasses(session, forcedNodeIds, []);
}
