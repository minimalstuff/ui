import type { ContextMenuDefaults } from '#components/context_menu/context_menu';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const CONTEXT_MENU_STATES: StateManifest<ContextMenuDefaults> = {
	component: 'ContextMenu',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'area class', props: { className: 'ms-rounded-md' } },
		{ name: 'panel class', props: { panelClassName: 'ms-p-2' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
