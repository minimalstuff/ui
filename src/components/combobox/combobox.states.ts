import type {
	ComboboxDefaults,
	ComboboxProps,
} from '#components/combobox/combobox';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type ComboboxState = ComboboxDefaults &
	Pick<
		ComboboxProps,
		| 'description'
		| 'error'
		| 'disabled'
		| 'required'
		| 'placeholder'
		| 'defaultValue'
	>;

const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const RADIUS_STATES: readonly ComponentState<ComboboxState>[] = RADII.map(
	(radius) => ({
		name: `radius ${radius}`,
		props: { radius, defaultValue: 'banana' },
	})
);

export const COMBOBOX_STATES: StateManifest<ComboboxState> = {
	component: 'Combobox',
	pseudoStates: ['hover', 'focus', 'focus-visible'],
	states: [
		{ name: 'default', props: { placeholder: 'Search a fruit' } },
		{ name: 'selected', props: { defaultValue: 'banana' } },
		{ name: 'description', props: { description: 'Pick your favourite' } },
		{ name: 'required', props: { required: true } },
		{ name: 'error', props: { error: 'This field is required' } },
		{ name: 'disabled', props: { disabled: true, defaultValue: 'banana' } },
		...RADIUS_STATES,
		{ name: 'unstyled', props: { unstyled: true, defaultValue: 'banana' } },
		{
			name: 'open',
			props: { defaultValue: 'banana', optionLabelOverflow: 'truncate' },
		},
	],
};
