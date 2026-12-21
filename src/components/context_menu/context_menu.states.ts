import type { ContextMenuDefaults } from '#components/context_menu/context_menu';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export const CONTEXT_MENU_STATES: StateManifest<ContextMenuDefaults> = {
	component: 'ContextMenu',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'open', props: {} },
		{ name: 'open radius none', props: { radius: 'none' } },
		{ name: 'open radius full', props: { radius: 'full' } },
		{ name: 'open area class', props: { className: 'ms-rounded-md' } },
		{ name: 'open panel class', props: { panelClassName: 'ms-p-2' } },
		{ name: 'open unstyled', props: { unstyled: true } },
	],
};
