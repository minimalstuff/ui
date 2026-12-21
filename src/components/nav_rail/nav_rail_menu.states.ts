import type { NavRailMenuDefaults } from '#components/nav_rail/nav_rail_menu';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type NavRailMenuState = NavRailMenuDefaults & {
	isMenuOpen?: boolean;
	hasAvatar?: boolean;
	count?: number;
};

export const NAV_RAIL_MENU_STATES: StateManifest<NavRailMenuState> = {
	component: 'NavRailMenu',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'with avatar', props: { hasAvatar: true } },
		{ name: 'with count', props: { count: 3 } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'open menu', props: { isMenuOpen: true } },
	],
};
