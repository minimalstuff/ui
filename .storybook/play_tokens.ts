import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';

type TokenOverrides = Readonly<Record<string, string>>;

/**
 * Sets resolved tokens on `<html>` while `assertions` runs, then removes them.
 * On the root they reach the elements a portal moves out of the story, such as
 * the panel of a Popover or a Drawer.
 */
export async function withTokens(
	tokens: TokenOverrides,
	assertions: () => Promise<void> | void
): Promise<void> {
	const rootStyle = document.documentElement.style;
	for (const [name, value] of Object.entries(tokens)) {
		rootStyle.setProperty(name, value);
	}
	try {
		await assertions();
	} finally {
		for (const name of Object.keys(tokens)) rootStyle.removeProperty(name);
	}
}

class MissingRelativeError extends Error {
	readonly code = 'E_MISSING_RELATIVE';
}

function requireRelative(relative: Element | null, name: string): Element {
	if (!relative) throw new MissingRelativeError(`The element has no ${name}.`);
	return relative;
}

export function getParent(element: Element): Element {
	return requireRelative(element.parentElement, 'parent');
}

export function getNextSibling(element: Element): Element {
	return requireRelative(element.nextElementSibling, 'next sibling');
}

export function getPreviousSibling(element: Element): Element {
	return requireRelative(element.previousElementSibling, 'previous sibling');
}

export function queryRequired(root: ParentNode, selector: string): Element {
	return requireRelative(root.querySelector(selector), selector);
}

export function readStyle(element: Element, property: string): string {
	return getComputedStyle(element).getPropertyValue(property);
}

/**
 * Lets transitions and animations run while `assertions` runs: the Storybook
 * test setup turns them off for every story, so a play that measures a
 * duration or waits for an exit must lift that rule, then put it back.
 */
export async function withMotionEnabled(
	assertions: () => Promise<void> | void
): Promise<void> {
	const disableMotionStyle = document.getElementById(DISABLE_MOTION_STYLE_ID);
	const parent = disableMotionStyle?.parentNode;
	disableMotionStyle?.remove();
	try {
		await assertions();
	} finally {
		if (disableMotionStyle) parent?.appendChild(disableMotionStyle);
	}
}
