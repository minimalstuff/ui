import { describe, expect, test } from 'vitest';

import { buildAnnouncement } from '#storybook/theme_generator/build_announcement.ts';

describe('buildAnnouncement', () => {
	test.each([
		[
			{ type: 'preset', presetName: 'Warm and round' },
			'Preset Warm and round applied.',
		],
		[{ type: 'undo' }, 'Undone.'],
		[{ type: 'redo' }, 'Redone.'],
		[{ type: 'reset' }, 'Theme reset to stock.'],
		[{ type: 'import' }, 'Imported theme applied.'],
	] as const)('should announce %o as "%s"', (action, message) => {
		expect(buildAnnouncement(action)).toBe(message);
	});
});
