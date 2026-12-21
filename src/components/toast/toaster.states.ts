import type { ToasterDefaults } from '#components/toast/toaster';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type ToasterTone = 'info' | 'success' | 'warning' | 'error';

export type ToasterState = ToasterDefaults & {
	/** Absent in the playground, which has a button per tone. */
	tone?: ToasterTone;
	hasDescription?: boolean;
	hasAction?: boolean;
	isPersistent?: boolean;
};

/** The toast store keeps five toasts at once, so a gallery cannot show more. */
export const TOASTER_STATES: StateManifest<ToasterState> = {
	component: 'Toaster',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'tone info', props: { tone: 'info' } },
		{
			name: 'tone success with description',
			props: { tone: 'success', hasDescription: true },
		},
		{
			name: 'tone warning with action',
			props: { tone: 'warning', hasAction: true },
		},
		{
			name: 'tone error with description and action',
			props: { tone: 'error', hasDescription: true, hasAction: true },
		},
		{
			name: 'persistent',
			props: { tone: 'info', isPersistent: true },
		},
	],
};
