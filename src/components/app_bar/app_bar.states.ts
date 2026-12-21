import type { AppBarDefaults } from '#components/app_bar/app_bar';
import type { StateManifest } from '#testing/states/state_manifest.ts';

type AppBarState = AppBarDefaults & {
	hasStart?: boolean;
	hasTitle?: boolean;
	hasEnd?: boolean;
};

export const APP_BAR_STATES: StateManifest<AppBarState> = {
	component: 'AppBar',
	pseudoStates: [],
	states: [
		{ name: 'title only', props: { hasTitle: true } },
		{
			name: 'start title end',
			props: { hasStart: true, hasTitle: true, hasEnd: true },
		},
		{
			name: 'size md',
			props: { size: 'md', hasStart: true, hasTitle: true, hasEnd: true },
		},
		{
			name: 'stack below md',
			props: {
				stackBelow: 'md',
				hasStart: true,
				hasTitle: true,
				hasEnd: true,
			},
		},
		{
			name: 'stack below lg',
			props: {
				stackBelow: 'lg',
				hasStart: true,
				hasTitle: true,
				hasEnd: true,
			},
		},
		{
			name: 'stack below xl',
			props: {
				stackBelow: 'xl',
				hasStart: true,
				hasTitle: true,
				hasEnd: true,
			},
		},
		{ name: 'start only', props: { hasStart: true } },
		{ name: 'end only', props: { hasEnd: true } },
		{
			name: 'unstyled',
			props: { unstyled: true, hasStart: true, hasTitle: true, hasEnd: true },
		},
	],
};
