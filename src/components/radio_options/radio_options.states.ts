import type { RadioOptionsDefaults } from '#components/radio_options/radio_options';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type RadioOptionsState = RadioOptionsDefaults & {
	content?: 'plain' | 'rich' | 'one-disabled';
	defaultValue?: string;
	disabled?: boolean;
	required?: boolean;
	error?: string;
	label?: string;
};

const ERROR_MESSAGE = 'Choose a delivery method';
const SELECTED_VALUE = 'standard';

export const RADIO_OPTIONS_STATES: StateManifest<RadioOptionsState> = {
	component: 'RadioOptions',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'vertical', props: {} },
		{ name: 'vertical selected', props: { defaultValue: SELECTED_VALUE } },
		{ name: 'horizontal', props: { orientation: 'horizontal' } },
		{
			name: 'horizontal selected',
			props: { orientation: 'horizontal', defaultValue: SELECTED_VALUE },
		},
		{ name: 'legend', props: { label: 'Delivery' } },
		{
			name: 'required',
			props: { label: 'Delivery', required: true },
		},
		{
			name: 'rich',
			props: { content: 'rich' },
		},
		{
			name: 'rich selected',
			props: { content: 'rich', defaultValue: SELECTED_VALUE },
		},
		{
			name: 'one option disabled',
			props: { content: 'one-disabled', defaultValue: SELECTED_VALUE },
		},
		{ name: 'disabled', props: { disabled: true } },
		{
			name: 'disabled selected',
			props: { disabled: true, defaultValue: SELECTED_VALUE },
		},
		{ name: 'error', props: { error: ERROR_MESSAGE } },
		{
			name: 'error selected',
			props: {
				content: 'rich',
				error: ERROR_MESSAGE,
				defaultValue: SELECTED_VALUE,
			},
		},
		{ name: 'radius none', props: { radius: 'none' } },
		{ name: 'radius full', props: { radius: 'full' } },
		{
			name: 'unstyled',
			props: { unstyled: true, defaultValue: SELECTED_VALUE },
		},
	],
};
