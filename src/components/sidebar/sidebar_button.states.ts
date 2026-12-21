import type { SidebarButtonDefaults } from '#components/sidebar/sidebar_button';
import type { SidebarEntryMode } from '#testing/states/sidebar_entry_frame.tsx';
import type { StateManifest } from '#testing/states/state_manifest.ts';

export type SidebarButtonState = SidebarButtonDefaults & {
	mode?: SidebarEntryMode;
	isActive?: boolean;
	count?: number;
	hasActions?: boolean;
};

const MODE_STATES = (['expanded', 'icons', 'rail'] as const).flatMap((mode) => [
	{ name: mode, props: { mode } },
	{ name: `${mode} pressed`, props: { mode, isActive: true } },
	{ name: `${mode} with count`, props: { mode, count: 3 } },
]);

export const SIDEBAR_BUTTON_STATES: StateManifest<SidebarButtonState> = {
	component: 'SidebarButton',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...MODE_STATES,
		{ name: 'with actions', props: { hasActions: true } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'pressed radius lg', props: { isActive: true, radius: 'lg' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'unstyled pressed', props: { unstyled: true, isActive: true } },
	],
};
