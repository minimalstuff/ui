import type { MenuGroupDefaults } from '#components/menu_group/menu_group';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const MENU_GROUP_STATES: StateManifest<MenuGroupDefaults> = {
	component: 'MenuGroup',
	pseudoStates: [],
	states: [
		{ name: 'default', props: {} },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
