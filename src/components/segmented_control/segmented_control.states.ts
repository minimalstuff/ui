import type { SegmentedControlDefaults } from '#components/segmented_control/segmented_control';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type SegmentedControlState = SegmentedControlDefaults & {
	hasIcons?: boolean;
	hideLegend?: boolean;
	disabled?: boolean;
	hasDisabledOption?: boolean;
};

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const SIZE_STATES: readonly ComponentState<SegmentedControlState>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size, hasIcons: true } })
);

export const SEGMENTED_CONTROL_STATES: StateManifest<SegmentedControlState> = {
	component: 'SegmentedControl',
	pseudoStates: ['hover', 'focus-visible'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'icons', props: { hasIcons: true } },
		{
			name: 'icons wide labels',
			props: { hasIcons: true, labelVisibility: 'wide' },
		},
		{ name: 'hidden legend', props: { hideLegend: true } },
		{ name: 'one option disabled', props: { hasDisabledOption: true } },
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'full width', props: { fullWidth: true } },
		...SIZE_STATES,
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
