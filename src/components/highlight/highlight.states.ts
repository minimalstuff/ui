import type { HighlightDefaults } from '#components/highlight/highlight';
import type { StateManifest } from '#testing/states/state_manifest.ts';

export const HIGHLIGHT_STATES: StateManifest<HighlightDefaults> = {
	component: 'Highlight',
	pseudoStates: [],
	states: [
		{ name: 'default', props: {} },
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
