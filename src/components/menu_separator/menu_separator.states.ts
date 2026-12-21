import type { MenuSeparatorDefaults } from '#components/menu_separator/menu_separator';
import type { StateManifest } from '#testing/states/state_manifest.ts';

export const MENU_SEPARATOR_STATES: StateManifest<MenuSeparatorDefaults> = {
	component: 'MenuSeparator',
	pseudoStates: [],
	states: [
		{ name: 'default', props: {} },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
