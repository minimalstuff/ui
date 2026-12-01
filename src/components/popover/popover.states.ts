import type { PopoverDefaults } from '#components/popover/popover';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const POPOVER_STATES: StateManifest<PopoverDefaults> = {
	component: 'Popover',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'side right', props: { side: 'right' } },
		{ name: 'align end', props: { align: 'end' } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'panel class', props: { panelClassName: 'ms-p-6' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
