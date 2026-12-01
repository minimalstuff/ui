import type { ToolbarDefaults } from '#components/toolbar/toolbar';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const TOOLBAR_STATES: StateManifest<ToolbarDefaults> = {
	component: 'Toolbar',
	pseudoStates: [],
	states: [
		{ name: 'horizontal', props: { orientation: 'horizontal' } },
		{ name: 'vertical', props: { orientation: 'vertical' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
