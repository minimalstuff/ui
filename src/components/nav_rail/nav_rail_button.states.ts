import type { NavRailButtonDefaults } from '#components/nav_rail/nav_rail_button';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type NavRailButtonState = NavRailButtonDefaults & {
	isExpanded?: boolean;
	count?: number;
};

export const NAV_RAIL_BUTTON_STATES: StateManifest<NavRailButtonState> = {
	component: 'NavRailButton',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'expanded', props: { isExpanded: true } },
		{ name: 'with count', props: { count: 3 } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'expanded radius sm', props: { isExpanded: true, radius: 'sm' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{
			name: 'unstyled expanded',
			props: { unstyled: true, isExpanded: true },
		},
	],
};
