import { afterEach } from 'vitest';
import { commands } from 'vitest/browser';

import { captureStorySnapshot } from '#storybook/style_snapshot/capture_story_snapshot.ts';
import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';
import { measureInitialValues } from '#storybook/style_snapshot/measure_initial_values.ts';

type ExcludedStory = {
	readonly storyFileSuffix: string;
	readonly storyName: string;
	readonly reason: string;
};

/** Stories whose computed styles are not reproducible between two runs, one line each with the reason. */
const EXCLUDED_STORIES: readonly ExcludedStory[] = [
	{
		storyFileSuffix: 'shared/invalid_field_focus_ring.stories.tsx',
		storyName: 'Invalid Fields Keep A Red Ring',
		reason:
			'Behaviour test added after the phase 1 baseline, no baseline to compare with',
	},
	{
		storyFileSuffix: 'shared/icon_color_slot.stories.tsx',
		storyName: 'Library Colour Holds On App Icons',
		reason:
			'Behaviour test added after the phase 1 baseline, no baseline to compare with',
	},
];

function isExcluded(storyFile: string, storyName: string): boolean {
	return EXCLUDED_STORIES.some(
		(excluded) =>
			storyFile.endsWith(excluded.storyFileSuffix) &&
			storyName === excluded.storyName
	);
}

afterEach(async ({ task }) => {
	if (isExcluded(task.file.filepath, task.name)) return;
	const motionOverride = document.getElementById(DISABLE_MOTION_STYLE_ID);
	motionOverride?.remove();
	try {
		const snapshot = await captureStorySnapshot(measureInitialValues());
		await commands.writeStyleSnapshot(task.name, snapshot);
	} finally {
		await commands.clearStoryPseudoStates();
		if (motionOverride) document.head.append(motionOverride);
	}
});
