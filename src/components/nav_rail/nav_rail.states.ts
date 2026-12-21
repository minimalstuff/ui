import type { NavRailDefaults } from '#components/nav_rail/nav_rail';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type NavRailState = NavRailDefaults & {
	currentIndex?: number;
	hasHeaderAndFooter?: boolean;
};

export const NAV_RAIL_STATES: StateManifest<NavRailState> = {
	component: 'NavRail',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'no current link', props: {} },
		{ name: 'first link current', props: { currentIndex: 0 } },
		{
			name: 'header and footer',
			props: { currentIndex: 1, hasHeaderAndFooter: true },
		},
		{
			name: 'unstyled',
			props: { unstyled: true, currentIndex: 1, hasHeaderAndFooter: true },
		},
	],
};
