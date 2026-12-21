import type { TabBarDefaults } from '#components/tab_bar/tab_bar';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type TabBarState = TabBarDefaults & { currentIndex?: number };

export const TAB_BAR_STATES: StateManifest<TabBarState> = {
	component: 'TabBar',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'no current link', props: {} },
		{ name: 'first link current', props: { currentIndex: 0 } },
		{ name: 'last link current', props: { currentIndex: 2 } },
		{ name: 'unstyled', props: { unstyled: true, currentIndex: 1 } },
	],
};
