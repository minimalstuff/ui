import type { TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type TabBarButtonState = TabBarButtonDefaults & {
	isExpanded?: boolean;
	count?: number;
};

export const TAB_BAR_BUTTON_STATES: StateManifest<TabBarButtonState> = {
	component: 'TabBarButton',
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
