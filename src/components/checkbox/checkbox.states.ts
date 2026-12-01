import type { CheckboxDefaults } from '#components/checkbox/checkbox';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type CheckboxState = CheckboxDefaults & {
	defaultChecked?: boolean;
	indeterminate?: boolean;
	disabled?: boolean;
	required?: boolean;
	error?: string;
	description?: string;
	'aria-label'?: string;
	isLabelled?: boolean;
};

const ERROR_MESSAGE = 'Accept the terms to continue';
const DESCRIPTION = 'Shown next to the label';

export const CHECKBOX_STATES: StateManifest<CheckboxState> = {
	component: 'Checkbox',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'inline', props: {} },
		{ name: 'inline checked', props: { defaultChecked: true } },
		{ name: 'inline indeterminate', props: { indeterminate: true } },
		{ name: 'inline disabled', props: { disabled: true } },
		{
			name: 'inline disabled checked',
			props: { disabled: true, defaultChecked: true },
		},
		{ name: 'inline required', props: { required: true } },
		{ name: 'inline error', props: { error: ERROR_MESSAGE } },
		{
			name: 'inline error checked',
			props: { error: ERROR_MESSAGE, defaultChecked: true },
		},
		{ name: 'inline description', props: { description: DESCRIPTION } },
		{
			name: 'inline unlabelled',
			props: { isLabelled: false, 'aria-label': 'Unlabelled option' },
		},
		{ name: 'inline full width', props: { fullWidth: true } },
		{ name: 'inline radius none', props: { radius: 'none' } },
		{ name: 'inline radius full', props: { radius: 'full' } },
		{ name: 'inline unstyled', props: { unstyled: true } },
		{ name: 'card', props: { variant: 'card' } },
		{ name: 'card checked', props: { variant: 'card', defaultChecked: true } },
		{
			name: 'card indeterminate',
			props: { variant: 'card', indeterminate: true },
		},
		{ name: 'card disabled', props: { variant: 'card', disabled: true } },
		{
			name: 'card disabled checked',
			props: { variant: 'card', disabled: true, defaultChecked: true },
		},
		{ name: 'card required', props: { variant: 'card', required: true } },
		{ name: 'card error', props: { variant: 'card', error: ERROR_MESSAGE } },
		{
			name: 'card error checked',
			props: { variant: 'card', error: ERROR_MESSAGE, defaultChecked: true },
		},
		{
			name: 'card description',
			props: { variant: 'card', description: DESCRIPTION },
		},
		{
			name: 'card description checked',
			props: {
				variant: 'card',
				description: DESCRIPTION,
				defaultChecked: true,
			},
		},
		{
			name: 'card unlabelled',
			props: {
				variant: 'card',
				isLabelled: false,
				'aria-label': 'Unlabelled card',
			},
		},
		{ name: 'card radius full', props: { variant: 'card', radius: 'full' } },
		{ name: 'card unstyled', props: { variant: 'card', unstyled: true } },
	],
};
