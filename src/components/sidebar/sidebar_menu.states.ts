import type { SidebarMenuDefaults } from '#components/sidebar/sidebar_menu';
import type { SidebarEntryMode } from '#storybook/states/sidebar_entry_frame';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type SidebarMenuState = SidebarMenuDefaults & {
	mode?: SidebarEntryMode;
	isMenuOpen?: boolean;
	hasAvatar?: boolean;
	count?: number;
};

export const SIDEBAR_MENU_STATES: StateManifest<SidebarMenuState> = {
	component: 'SidebarMenu',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'expanded', props: {} },
		{ name: 'icons', props: { mode: 'icons' } },
		{ name: 'rail', props: { mode: 'rail' } },
		{ name: 'with avatar', props: { hasAvatar: true } },
		{ name: 'icons with avatar', props: { mode: 'icons', hasAvatar: true } },
		{ name: 'with count', props: { count: 3 } },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'open menu', props: { isMenuOpen: true } },
	],
};
