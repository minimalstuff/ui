import type { InputDefaults, InputProps } from '#components/input/input';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type InputState = InputDefaults &
	Pick<
		InputProps,
		| 'description'
		| 'error'
		| 'disabled'
		| 'required'
		| 'placeholder'
		| 'defaultValue'
		| 'minLength'
		| 'maxLength'
		| 'showCharCount'
		| 'startIcon'
		| 'end'
	>;

const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;
const TWENTY_CHARACTERS = 'abcdefghijklmnopqrst';
const TWENTY_FIVE_CHARACTERS = 'abcdefghijklmnopqrstuvwxy';

const RADIUS_STATES: readonly ComponentState<InputState>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const INPUT_STATES: StateManifest<InputState> = {
	component: 'Input',
	pseudoStates: ['hover', 'focus', 'focus-visible'],
	states: [
		{ name: 'default', props: { placeholder: 'Type here' } },
		{ name: 'filled', props: { defaultValue: 'Hello' } },
		{ name: 'description', props: { description: 'Shown on your profile' } },
		{ name: 'required', props: { required: true } },
		{ name: 'error', props: { error: 'This field is required' } },
		{ name: 'disabled', props: { disabled: true, defaultValue: 'Locked' } },
		{
			name: 'start icon',
			props: { startIcon: 'ms-icon-search', placeholder: 'Search' },
		},
		{ name: 'end', props: { end: 'Ctrl K', placeholder: 'Search' } },
		{
			name: 'start icon and end',
			props: {
				startIcon: 'ms-icon-search',
				end: 'Ctrl K',
				defaultValue: 'Hello',
			},
		},
		{
			name: 'start icon disabled',
			props: {
				startIcon: 'ms-icon-search',
				end: 'Ctrl K',
				disabled: true,
				defaultValue: 'Locked',
			},
		},
		{
			name: 'start icon error',
			props: { startIcon: 'ms-icon-search', error: 'This field is required' },
		},
		...RADIUS_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
		{
			name: 'char count',
			props: { showCharCount: true, maxLength: 30, defaultValue: 'Hello' },
		},
		{
			name: 'char count at limit',
			props: {
				showCharCount: true,
				maxLength: 20,
				defaultValue: TWENTY_CHARACTERS,
			},
		},
		{
			name: 'char count over limit',
			props: {
				showCharCount: true,
				maxLength: 20,
				defaultValue: TWENTY_FIVE_CHARACTERS,
			},
		},
		{
			name: 'char count min',
			props: { showCharCount: true, minLength: 5, defaultValue: 'abc' },
		},
		{
			name: 'char count min and max',
			props: {
				showCharCount: true,
				minLength: 5,
				maxLength: 20,
				defaultValue: 'abcdefgh',
			},
		},
	],
};
