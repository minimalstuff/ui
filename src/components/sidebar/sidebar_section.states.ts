import type { SidebarSectionDefaults } from '#components/sidebar/sidebar_section';
import type { SidebarEntryMode } from '#testing/states/sidebar_entry_frame.tsx';
import type { StateManifest } from '#testing/states/state_manifest.ts';

export type SidebarSectionState = SidebarSectionDefaults & {
	mode?: SidebarEntryMode;
};

export const SIDEBAR_SECTION_STATES: StateManifest<SidebarSectionState> = {
	component: 'SidebarSection',
	pseudoStates: [],
	states: [
		{ name: 'expanded', props: {} },
		{ name: 'icons', props: { mode: 'icons' } },
		{ name: 'rail', props: { mode: 'rail' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'unstyled icons', props: { unstyled: true, mode: 'icons' } },
	],
};
