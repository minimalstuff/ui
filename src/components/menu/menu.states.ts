import type { MenuDefaults } from '#components/menu/menu';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const MENU_STATES: StateManifest<MenuDefaults> = {
	component: 'Menu',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'side right', props: { side: 'right' } },
		{ name: 'align end', props: { align: 'end' } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'panel class', props: { panelClassName: 'ms-p-2' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
