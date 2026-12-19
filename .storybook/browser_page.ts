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

/** Presses Tab on the real keyboard. Outside Vitest it falls back to Storybook's `userEvent.tab`. */
export async function pressTab(): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.tab();
		return;
	}
	await browserApi.userEvent.tab();
}

/** Types `keys` on the real keyboard, so native behaviour applies (arrows on a radio group). Outside Vitest it falls back to Storybook's `userEvent.keyboard`. */
export async function pressKeys(keys: string): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.keyboard(keys);
		return;
	}
	await browserApi.userEvent.keyboard(keys);
}

/** Clicks with the real mouse, so pointer capture and click retargeting apply. Outside Vitest it falls back to Storybook's `userEvent.click`. */
export async function clickElement(
	element: Element,
	position?: Readonly<{ x: number; y: number }>
): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.click(element);
		return;
	}
	await browserApi.userEvent.click(element, { position });
}

/** Double-clicks with the real mouse. Outside Vitest it falls back to Storybook's `userEvent.dblClick`. */
export async function doubleClickElement(
	element: Element,
	position?: Readonly<{ x: number; y: number }>
): Promise<void> {
	const browserApi = await loadBrowserApi();
	if (!browserApi) {
		await userEvent.dblClick(element);
		return;
	}
	await browserApi.userEvent.dblClick(element, { position });
}

/** Drags `source` onto `target` with the real mouse. A no-op outside Vitest. */
export async function dragElementTo(
	source: Element,
	target: Element
): Promise<void> {
	const browserApi = await loadBrowserApi();
	await browserApi?.userEvent.dragAndDrop(source, target);
}
