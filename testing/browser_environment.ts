import { commands, page } from 'vitest/browser';

import { withMotionEnabled } from '#storybook/play_tokens.ts';

type Viewport = { readonly width: number; readonly height: number };

/** Resizes the page while `run` runs, then puts the previous size back. */
export async function withViewport(
	viewport: Viewport,
	run: () => Promise<void>
): Promise<void> {
	const previousWidth = window.innerWidth;
	const previousHeight = window.innerHeight;
	await page.viewport(viewport.width, viewport.height);
	try {
		await run();
	} finally {
		await page.viewport(previousWidth, previousHeight);
	}
}

/** Runs with the reduced motion preference lifted, as a visitor who wants animations has it: the transitions stay disabled until `withMotionEnabled` lifts the rule. */
export async function withoutReducedMotion(
	run: () => Promise<void>
): Promise<void> {
	await commands.emulateStoryMedia({
		reducedMotion: 'no-preference',
		forcedColors: 'none',
	});
	try {
		await run();
	} finally {
		await commands.emulateStoryMedia({
			reducedMotion: 'reduce',
			forcedColors: 'none',
		});
	}
}

/** Runs with the user's motion preference off and the transitions on, as a visitor who wants animations sees them. */
export function withFullMotion(run: () => Promise<void>): Promise<void> {
	return withoutReducedMotion(() => withMotionEnabled(run));
}
