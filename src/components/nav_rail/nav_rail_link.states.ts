import type { NavRailLinkDefaults } from '#components/nav_rail/nav_rail_link';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type NavRailLinkState = NavRailLinkDefaults & { isCurrent?: boolean };

export const NAV_RAIL_LINK_STATES: StateManifest<NavRailLinkState> = {
	component: 'NavRailLink',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'current', props: { isCurrent: true } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'current radius sm', props: { isCurrent: true, radius: 'sm' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{
			name: 'unstyled current',
			props: { unstyled: true, isCurrent: true },
		},
	],
};
