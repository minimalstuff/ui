import type { SplitButtonDefaults } from '#components/split_button/split_button';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type SplitButtonState = SplitButtonDefaults & {
	disabled?: boolean;
	loading?: boolean;
	isMenuOpen?: boolean;
};

const VARIANTS = ['solid', 'outline', 'ghost', 'subtle'] as const;
const COLORS = [
	'primary',
	'neutral',
	'danger',
	'success',
	'warning',
	'info',
] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const LOOKS: readonly ComponentState<SplitButtonState>[] = VARIANTS.flatMap(
	(variant) =>
		COLORS.map((color) => ({
			name: `${variant} ${color}`,
			props: { variant, color },
		}))
);

const SIZE_STATES: readonly ComponentState<SplitButtonState>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

const RADIUS_STATES: readonly ComponentState<SplitButtonState>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const SPLIT_BUTTON_STATES: StateManifest<SplitButtonState> = {
	component: 'SplitButton',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		...SIZE_STATES,
		...RADIUS_STATES,
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'loading', props: { loading: true } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'menu open', props: { isMenuOpen: true } },
	],
};
