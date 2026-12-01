import type { CheckboxOptionsDefaults } from '#components/checkbox_options/checkbox_options';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type CheckboxOptionsState = CheckboxOptionsDefaults & {
	content?: 'plain' | 'rich' | 'one-disabled';
	defaultValues?: readonly string[];
	disabled?: boolean;
	required?: boolean;
	error?: string;
	label?: string;
};

const ERROR_MESSAGE = 'Choose at least one topic';
const SELECTED_VALUES = ['news'];

export const CHECKBOX_OPTIONS_STATES: StateManifest<CheckboxOptionsState> = {
	component: 'CheckboxOptions',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'vertical', props: {} },
		{ name: 'vertical selected', props: { defaultValues: SELECTED_VALUES } },
		{ name: 'horizontal', props: { orientation: 'horizontal' } },
		{
			name: 'horizontal selected',
			props: { orientation: 'horizontal', defaultValues: SELECTED_VALUES },
		},
		{ name: 'legend', props: { label: 'Topics' } },
		{ name: 'required', props: { label: 'Topics', required: true } },
		{ name: 'rich', props: { content: 'rich' } },
		{
			name: 'rich selected',
			props: { content: 'rich', defaultValues: SELECTED_VALUES },
		},
		{
			name: 'one option disabled',
			props: { content: 'one-disabled', defaultValues: SELECTED_VALUES },
		},
		{ name: 'disabled', props: { disabled: true } },
		{
			name: 'disabled selected',
			props: { disabled: true, defaultValues: SELECTED_VALUES },
		},
		{ name: 'error', props: { error: ERROR_MESSAGE } },
		{
			name: 'error selected',
			props: {
				content: 'rich',
				error: ERROR_MESSAGE,
				defaultValues: SELECTED_VALUES,
			},
		},
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'radius full', props: { radius: 'full' } },
		{
			name: 'unstyled',
			props: { unstyled: true, defaultValues: SELECTED_VALUES },
		},
	],
};
