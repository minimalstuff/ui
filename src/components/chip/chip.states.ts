import type { ChipDefaults } from '#components/chip/chip';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type ChipState = ChipDefaults & {
	pressed?: boolean;
	disabled?: boolean;
	hasIcon?: boolean;
	hasBadge?: boolean;
};

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const SIZE_STATES: readonly ComponentState<ChipState>[] = SIZES.flatMap(
	(size) => [
		{ name: `size ${size}`, props: { size, hasIcon: true, hasBadge: true } },
		{
			name: `size ${size} pressed`,
			props: { size, pressed: true, hasIcon: true, hasBadge: true },
		},
	]
);

export const CHIP_STATES: StateManifest<ChipState> = {
	component: 'Chip',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		{ name: 'released', props: {} },
		{ name: 'pressed', props: { pressed: true } },
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'disabled pressed', props: { disabled: true, pressed: true } },
		...SIZE_STATES,
		{ name: 'radius full', props: { radius: 'full', pressed: true } },
		{ name: 'unstyled', props: { unstyled: true, pressed: true } },
	],
};
