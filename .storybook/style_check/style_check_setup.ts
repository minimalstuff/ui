import { afterEach, beforeEach } from 'vitest';
import { commands } from 'vitest/browser';

import { checkStory } from '#storybook/style_check/check_story.ts';
import { resetHeldExitSelectors } from '#storybook/style_check/held_exit_selectors.ts';
import { isSlotCheckExempt } from '#storybook/style_check/style_check_exceptions.ts';
import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';

const STATE_STORY_FILE_SUFFIXES = [
	'.states.stories.tsx',
	'/states.browser.test.tsx',
	'.states.browser.test.tsx',
];

class StyleCheckFailureError extends Error {
	readonly code = 'E_STYLE_CHECK_FAILURE';
}

beforeEach(async () => {
	resetHeldExitSelectors();
	await commands.startRuleUsageTracking();
});

afterEach(async ({ task }) => {
	const motionOverride = document.getElementById(DISABLE_MOTION_STYLE_ID);
	motionOverride?.remove();
	try {
		const { failures, report } = await checkStory(
			STATE_STORY_FILE_SUFFIXES.some((suffix) =>
				task.file.filepath.endsWith(suffix)
			),
			isSlotCheckExempt(task.file.filepath, task.name)
		);
		await commands.writeStyleCheckReport(task.name, report);
		if (failures.length === 0) return;
		throw new StyleCheckFailureError(
			`${task.name}: ${failures.length} style check failures\n${failures.join('\n')}`
		);
	} finally {
		await commands.clearStoryPseudoStates();
		if (motionOverride) document.head.append(motionOverride);
	}
});
