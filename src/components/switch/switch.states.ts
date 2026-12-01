import type { SwitchDefaults } from '#components/switch/switch';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type SwitchState = SwitchDefaults & {
	defaultChecked?: boolean;
	disabled?: boolean;
	required?: boolean;
	error?: string;
	description?: string;
	'aria-label'?: string;
	isLabelled?: boolean;
};

const ERROR_MESSAGE = 'Turn this on to continue';

export const SWITCH_STATES: StateManifest<SwitchState> = {
	component: 'Switch',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'off', props: {} },
		{ name: 'on', props: { defaultChecked: true } },
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'disabled on', props: { disabled: true, defaultChecked: true } },
		{ name: 'required', props: { required: true } },
		{ name: 'error', props: { error: ERROR_MESSAGE } },
		{
			name: 'error on',
			props: { error: ERROR_MESSAGE, defaultChecked: true },
		},
		{
			name: 'description',
			props: { description: 'Shown below the label' },
		},
		{
			name: 'unlabelled',
			props: { isLabelled: false, 'aria-label': 'Unlabelled switch' },
		},
		{ name: 'full width', props: { fullWidth: true } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
