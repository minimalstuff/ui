import { commands, page } from 'vitest/browser';

import type { OriginalViewport } from '#storybook/style_check/apply_condition.ts';
import { waitForQuietDocument } from '#storybook/style_snapshot/wait_for_quiet_document.ts';

const REDUCED_MOTION_OF_THE_INSTANCE = {
	reducedMotion: 'reduce',
	forcedColors: 'none',
} as const;

/** Undoes `applyCondition`: forced pseudo-classes, emulated media and the viewport go back to what the browser instance set. */
export async function clearCondition(
	viewport: Readonly<OriginalViewport>
): Promise<void> {
	await commands.clearStoryPseudoStates();
	await commands.emulateStoryMedia(REDUCED_MOTION_OF_THE_INSTANCE);
	if (window.innerWidth === viewport.width) return;
	await page.viewport(viewport.width, viewport.height);
	await waitForQuietDocument();
}
