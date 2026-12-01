import { commands, page } from 'vitest/browser';

import type { CheckCondition } from '#storybook/style_check/check_conditions.ts';
import { waitForStableDocument } from '#storybook/style_check/wait_for_stable_document.ts';
import { settleAnimations } from '#storybook/style_snapshot/settle_animations.ts';
import { waitForQuietDocument } from '#storybook/style_snapshot/wait_for_quiet_document.ts';

export type OriginalViewport = {
	readonly width: number;
	readonly height: number;
};

/** Puts the story in a condition: the media it sees, the width of the viewport, the pseudo-class forced on every element. */
export async function applyCondition(
	condition: Readonly<CheckCondition>,
	viewport: Readonly<OriginalViewport>
): Promise<void> {
	await commands.emulateStoryMedia(condition.media);
	if (condition.viewportWidth !== undefined) {
		await page.viewport(condition.viewportWidth, viewport.height);
		await waitForQuietDocument();
		await waitForStableDocument();
	}
	if (condition.forcedState) {
		await commands.forceStoryPseudoState(condition.forcedState);
	}
	settleAnimations();
}
