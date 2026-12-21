import type { PopoverDefaults } from '#components/popover/popover';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const POPOVER_STATES: StateManifest<PopoverDefaults> = {
	component: 'Popover',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'open default', props: {} },
		{ name: 'open side right', props: { side: 'right' } },
		{ name: 'open align end', props: { align: 'end' } },
		{ name: 'open radius none', props: { radius: 'none' } },
		{ name: 'open radius full', props: { radius: 'full' } },
		{ name: 'open panel class', props: { panelClassName: 'ms-p-6' } },
		{ name: 'open unstyled', props: { unstyled: true } },
	],
};
