import '#components/tabs/tabs.css';

import { describe, expect, it } from 'vitest';

import { findKeyframeProblems } from '#storybook/style_check/find_keyframe_problems.ts';
import { readLibraryKeyframes } from '#storybook/style_check/read_library_keyframes.ts';

const EXPECTED_KEYFRAMES = [
	'ms-pulse',
	'ms-spin',
	'ms-tabs-panel-in',
	'ms-toast-timer',
] as const;

describe('Library keyframes', () => {
	it('should hold no style value and declare every expected keyframes', () => {
		const declarations = readLibraryKeyframes();
		const names = new Set(declarations.map(({ keyframes }) => keyframes));

		expect(EXPECTED_KEYFRAMES.filter((name) => !names.has(name))).toEqual([]);
		expect(findKeyframeProblems(declarations)).toEqual([]);
	});
});
