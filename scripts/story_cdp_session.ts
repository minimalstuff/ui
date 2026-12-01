import type { CDPSession, Page } from 'playwright';
import type { BrowserCommandContext } from 'vitest/node';

export type CdpDomNode = {
	readonly nodeId: number;
	readonly backendNodeId?: number;
	readonly nodeName: string;
	readonly attributes?: readonly string[];
	readonly children?: readonly CdpDomNode[];
	readonly contentDocument?: CdpDomNode;
};

export type StoryCdpSession = {
	readonly session: CDPSession;
	/** Ids of the stylesheets that hold the library's CSS, once every `styleSheetAdded` event is handled. */
	listLibraryStyleSheetIds: () => Promise<ReadonlySet<string>>;
};

const LIBRARY_STYLE_ID_ATTRIBUTE = 'data-vite-dev-id';
const LIBRARY_STYLESHEET_FILE = 'dist/minimalstuff-ui.css';
const TESTER_IFRAME_NAME = 'vitest-iframe';

const sessionsByPage = new WeakMap<Page, StoryCdpSession>();

export class StoryCdpSessionError extends Error {
	readonly code = 'E_STORY_CDP_SESSION';
}

export function readAttribute(
	node: Readonly<CdpDomNode>,
	name: string
): string | undefined {
	const nameIndex = node.attributes?.indexOf(name) ?? -1;
	if (nameIndex === -1) return undefined;
	return node.attributes?.[nameIndex + 1];
}

async function isLibraryStyleSheetOwner(
	session: CDPSession,
	backendNodeId: number
): Promise<boolean> {
	const { node } = await session.send('DOM.describeNode', { backendNodeId });
	const devId = readAttribute(node, LIBRARY_STYLE_ID_ATTRIBUTE);
	return devId?.endsWith(LIBRARY_STYLESHEET_FILE) === true;
}

function createStoryCdpSession(session: CDPSession): StoryCdpSession {
	const libraryStyleSheetIds = new Set<string>();
	const pendingOwners: Promise<void>[] = [];
	session.on('CSS.styleSheetAdded', ({ header }) => {
		if (header.ownerNode === undefined) return;
		const { styleSheetId, ownerNode } = header;
		pendingOwners.push(
			isLibraryStyleSheetOwner(session, ownerNode)
				.then((isLibrary) => {
					if (isLibrary) libraryStyleSheetIds.add(styleSheetId);
				})
				.catch(() => undefined)
		);
	});
	session.on('CSS.styleSheetRemoved', ({ styleSheetId }) => {
		libraryStyleSheetIds.delete(styleSheetId);
	});
	return {
		session,
		listLibraryStyleSheetIds: async () => {
			await Promise.all(pendingOwners.splice(0));
			return libraryStyleSheetIds;
		},
	};
}

/** One DevTools session per page, with the DOM and CSS domains enabled and the library's stylesheets tracked. */
export async function getStoryCdpSession(
	context: BrowserCommandContext
): Promise<StoryCdpSession> {
	const cachedSession = sessionsByPage.get(context.page);
	if (cachedSession) return cachedSession;
	const session = await context.page.context().newCDPSession(context.page);
	const storySession = createStoryCdpSession(session);
	await session.send('DOM.enable');
	await session.send('CSS.enable');
	sessionsByPage.set(context.page, storySession);
	return storySession;
}

function isTesterIframe(node: Readonly<CdpDomNode>): boolean {
	return (
		node.nodeName === 'IFRAME' &&
		readAttribute(node, 'name') === TESTER_IFRAME_NAME
	);
}

function findTesterDocument(
	node: Readonly<CdpDomNode>
): CdpDomNode | undefined {
	if (isTesterIframe(node)) return node.contentDocument;
	const childNodes = [...(node.children ?? [])];
	if (node.contentDocument) childNodes.push(node.contentDocument);
	for (const childNode of childNodes) {
		const testerDocument = findTesterDocument(childNode);
		if (testerDocument) return testerDocument;
	}
	return undefined;
}

/** The DOM tree of the document the story renders in, pierced through every iframe. */
export async function readTesterDocument(
	session: CDPSession
): Promise<CdpDomNode> {
	const { root } = await session.send('DOM.getDocument', {
		depth: -1,
		pierce: true,
	});
	const testerDocument = findTesterDocument(root);
	if (testerDocument) return testerDocument;
	throw new StoryCdpSessionError(
		`Tester iframe named ${TESTER_IFRAME_NAME} not found in the page`
	);
}
