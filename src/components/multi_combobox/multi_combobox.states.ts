import type {
	MultiComboboxDefaults,
	MultiComboboxProps,
} from '#components/multi_combobox/multi_combobox';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type MultiComboboxState = MultiComboboxDefaults &
	Pick<
		MultiComboboxProps,
		| 'description'
		| 'error'
		| 'disabled'
		| 'required'
		| 'placeholder'
		| 'defaultValues'
		| 'maxSelectedValues'
	>;

const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const RADIUS_STATES: readonly ComponentState<MultiComboboxState>[] = RADII.map(
	(radius) => ({
		name: `radius ${radius}`,
		props: { radius, defaultValues: ['apple', 'banana'] },
	})
);

export const MULTI_COMBOBOX_STATES: StateManifest<MultiComboboxState> = {
	component: 'MultiCombobox',
	pseudoStates: ['hover', 'focus', 'focus-visible'],
	states: [
		{ name: 'default', props: { placeholder: 'Select fruits' } },
		{ name: 'selected', props: { defaultValues: ['apple', 'banana'] } },
		{
			name: 'overflow',
			props: { defaultValues: ['apple', 'banana', 'cherry'] },
		},
		{ name: 'description', props: { description: 'Pick your favourites' } },
		{ name: 'required', props: { required: true } },
		{ name: 'error', props: { error: 'Select at least one fruit' } },
		{
			name: 'disabled',
			props: { disabled: true, defaultValues: ['apple', 'banana'] },
		},
		...RADIUS_STATES,
		{
			name: 'unstyled',
			props: { unstyled: true, defaultValues: ['apple', 'banana'] },
		},
		{
			name: 'open empty',
			props: { maxSelectedValues: 2 },
		},
		{
			name: 'open',
			props: {
				defaultValues: ['apple', 'banana'],
				maxSelectedValues: 2,
				optionLabelOverflow: 'truncate',
			},
		},
	],
};
