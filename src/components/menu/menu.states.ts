import type { MenuDefaults } from '#components/menu/menu';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const MENU_STATES: StateManifest<MenuDefaults> = {
	component: 'Menu',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'open', props: {} },
		{ name: 'open side right', props: { side: 'right' } },
		{ name: 'open align end', props: { align: 'end' } },
		{ name: 'open radius none', props: { radius: 'none' } },
		{ name: 'open radius full', props: { radius: 'full' } },
		{ name: 'open panel class', props: { panelClassName: 'ms-p-2' } },
		{ name: 'open unstyled', props: { unstyled: true } },
	],
};
