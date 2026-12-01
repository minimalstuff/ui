import type { AlertDefaults } from '#components/alert/alert';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type AlertState = AlertDefaults & {
	hasTitle?: boolean;
	hasActions?: boolean;
	isDismissible?: boolean;
	icon?: false;
};

const TONES = ['info', 'success', 'warning', 'danger'] as const;

const LOOKS: readonly ComponentState<AlertState>[] = TONES.flatMap((tone) => [
	{ name: tone, props: { tone } },
	{ name: `${tone} with title`, props: { tone, hasTitle: true } },
	{ name: `${tone} with actions`, props: { tone, hasActions: true } },
	{ name: `${tone} dismissible`, props: { tone, isDismissible: true } },
]);

export const ALERT_STATES: StateManifest<AlertState> = {
	component: 'Alert',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		{ name: 'without icon', props: { icon: false } },
		{
			name: 'full',
			props: {
				tone: 'danger',
				hasTitle: true,
				hasActions: true,
				isDismissible: true,
			},
		},
		{ name: 'unstyled', props: { unstyled: true, hasTitle: true } },
	],
};
