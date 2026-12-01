import type { SelectDefaults, SelectProps } from '#components/select/select';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type SelectState = SelectDefaults &
	Pick<
		SelectProps,
		| 'description'
		| 'error'
		| 'disabled'
		| 'required'
		| 'placeholder'
		| 'defaultValue'
	>;

const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const RADIUS_STATES: readonly ComponentState<SelectState>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const SELECT_STATES: StateManifest<SelectState> = {
	component: 'Select',
	pseudoStates: ['hover', 'focus', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'placeholder', props: { placeholder: 'Choose a fruit' } },
		{ name: 'selected', props: { defaultValue: 'banana' } },
		{ name: 'description', props: { description: 'Pick your favourite' } },
		{ name: 'required', props: { required: true } },
		{ name: 'error', props: { error: 'This field is required' } },
		{ name: 'disabled', props: { disabled: true, defaultValue: 'banana' } },
		...RADIUS_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
