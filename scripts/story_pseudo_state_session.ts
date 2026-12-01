import type { CDPSession } from 'playwright';
import type { BrowserCommandContext } from 'vitest/node';

import {
	getStoryCdpSession,
	readTesterDocument,
} from '#node-scripts/story_cdp_session.ts';
import type { ForcedState } from '#node-scripts/style_snapshot_types.ts';

const ALL_ELEMENTS_SELECTOR = '*';

const forcedNodeIdsBySession = new WeakMap<CDPSession, number[]>();
const forcedDocumentNodeIdBySession = new WeakMap<CDPSession, number>();

/**
 * The node id of the story document while a pseudo-class is forced, or
 * `undefined`. `DOM.getDocument` discards every node id the session handed out
 * and the browser drops the forced pseudo-classes with them, so whoever reads
 * the document in that state has to reuse this id instead of asking again.
 */
export function readForcedDocumentNodeId(
	session: CDPSession
): number | undefined {
	return forcedDocumentNodeIdBySession.get(session);
}

async function listStoryElementNodeIds(session: CDPSession): Promise<number[]> {
	const testerDocument = await readTesterDocument(session);
	forcedDocumentNodeIdBySession.set(session, testerDocument.nodeId);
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
	const { session } = await getStoryCdpSession(context);
	await clearPseudoStatesOnStory(context);
	const nodeIds = await listStoryElementNodeIds(session);
	await setForcedPseudoClasses(session, nodeIds, [state]);
	forcedNodeIdsBySession.set(session, nodeIds);
}

export async function clearPseudoStatesOnStory(
	context: BrowserCommandContext
): Promise<void> {
	const { session } = await getStoryCdpSession(context);
	const forcedNodeIds = forcedNodeIdsBySession.get(session);
	if (!forcedNodeIds) return;
	forcedNodeIdsBySession.delete(session);
	forcedDocumentNodeIdBySession.delete(session);
	await setForcedPseudoClasses(session, forcedNodeIds, []);
}
