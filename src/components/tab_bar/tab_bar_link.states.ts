import type { TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type TabBarLinkState = TabBarLinkDefaults & { isCurrent?: boolean };

export const TAB_BAR_LINK_STATES: StateManifest<TabBarLinkState> = {
	component: 'TabBarLink',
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
