import '#components/tabs/tabs.css';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { findKeyframeProblems } from '#storybook/style_check/find_keyframe_problems.ts';
import { readLibraryKeyframes } from '#storybook/style_check/read_library_keyframes.ts';

const meta = {
	title: 'Theme/Keyframes read tokens',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const EXPECTED_KEYFRAMES = [
	'ms-pulse',
	'ms-spin',
	'ms-tabs-panel-in',
	'ms-toast-timer',
] as const;

export const LibraryKeyframes: Story = {
	name: 'Library Keyframes Hold No Style Value',
	render: () => <p>The keyframes of the library are read from the CSSOM.</p>,
	play: async () => {
		const declarations = readLibraryKeyframes();
		const names = new Set(declarations.map(({ keyframes }) => keyframes));

		await expect(EXPECTED_KEYFRAMES.filter((name) => !names.has(name))).toEqual(
			[]
		);
		await expect(findKeyframeProblems(declarations)).toEqual([]);
	},
};
