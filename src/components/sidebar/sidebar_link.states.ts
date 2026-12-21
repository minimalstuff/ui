import type { SidebarLinkDefaults } from '#components/sidebar/sidebar_link';
import type { SidebarEntryMode } from '#testing/states/sidebar_entry_frame.tsx';
import type { StateManifest } from '#testing/states/state_manifest.ts';

export type SidebarLinkState = SidebarLinkDefaults & {
	mode?: SidebarEntryMode;
	isActive?: boolean;
	count?: number;
	hasActions?: boolean;
	hasIcon?: boolean;
};

const MODE_STATES = (['expanded', 'icons', 'rail'] as const).flatMap((mode) => [
	{ name: mode, props: { mode } },
	{ name: `${mode} current`, props: { mode, isActive: true } },
	{ name: `${mode} with count`, props: { mode, count: 3 } },
]);

export const SIDEBAR_LINK_STATES: StateManifest<SidebarLinkState> = {
	component: 'SidebarLink',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...MODE_STATES,
		...(['expanded', 'icons', 'rail'] as const).map((mode) => ({
			name: `${mode} without icon`,
			props: { mode, hasIcon: false },
		})),
		{ name: 'with actions', props: { hasActions: true } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'current radius lg', props: { isActive: true, radius: 'lg' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'unstyled current', props: { unstyled: true, isActive: true } },
	],
};
