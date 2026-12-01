import { userEvent } from 'storybook/test';
import type * as VitestBrowser from 'vitest/browser';

/**
 * `vitest/browser` throws as soon as it is evaluated outside Vitest's Browser
 * Mode, and story modules are evaluated by plain Storybook too (the Overview
 * page imports them all). Stories therefore never import it statically: these
 * helpers load it with a dynamic `import()` when a play function runs, and
 * degrade when it is not available.
 */
async function loadBrowserApi(): Promise<typeof VitestBrowser | null> {
	try {
		return await import('vitest/browser');
	} catch {
		return null;
	}
}

/** Resizes the page viewport. A no-op outside Vitest: the play function then runs at the real viewport. */
export async function setViewport(
	width: number,
	height: number
): Promise<void> {
	const browserApi = await loadBrowserApi();
	await browserApi?.page.viewport(width, height);
}

/** Moves a real pointer over `element`, so CSS `:hover` applies. Outside Vitest it falls back to Storybook's `userEvent.hover`, which only dispatches events. */
export async function hoverElement(element: Element): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.hover(element);
		return;
	}
	await browserApi.userEvent.hover(element);
}

/**
 * Presses a real pointer on the centre of `element`, without Playwright's
 * actionability wait, so an element the browser makes unreachable (`inert`)
 * is still aimed at: the click then lands on whatever sits there instead.
 * Outside Vitest it falls back to Storybook's `userEvent.click`, which only
 * dispatches events and so ignores `inert`.
 */
export async function clickWithPointer(element: Element): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.click(element);
		return;
	}
	await browserApi.userEvent.click(element, { force: true });
}
