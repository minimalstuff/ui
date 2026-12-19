import type { SpinnerProps } from '#components/spinner/spinner';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type SpinnerState = SpinnerProps;

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const SIZE_STATES: readonly ComponentState<SpinnerState>[] = SIZES.flatMap(
	(size) => [
		{ name: `size ${size}`, props: { size } },
		{ name: `size ${size} with label`, props: { size, label: 'Loading' } },
	]
);

export const SPINNER_STATES: StateManifest<SpinnerState> = {
	component: 'Spinner',
	pseudoStates: [],
	states: [
		...SIZE_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'ring', props: { shape: 'ring' } },
		{ name: 'ring with label', props: { shape: 'ring', label: 'Loading' } },
		{ name: 'ring unstyled', props: { shape: 'ring', unstyled: true } },
		{ name: 'decorative', props: { decorative: true } },
		{ name: 'decorative ring', props: { decorative: true, shape: 'ring' } },
	],
};
