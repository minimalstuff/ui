import type { ButtonDefaults } from '#components/button/button';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type ButtonState = ButtonDefaults & {
	disabled?: boolean;
	loading?: boolean;
	pressed?: boolean;
};

const VARIANTS = ['solid', 'outline', 'ghost', 'subtle'] as const;
const COLORS = ['primary', 'neutral', 'danger', 'success', 'info'] as const;

const RADII = ['none', 'sm', 'xl'] as const;

const LOOKS: readonly ComponentState<ButtonState>[] = VARIANTS.flatMap(
	(variant) =>
		COLORS.map((color) => ({
			name: `${variant} ${color}`,
			props: { variant, color },
		}))
);

const RADIUS_STATES: readonly ComponentState<ButtonState>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const BUTTON_STATES: StateManifest<ButtonState> = {
	component: 'Button',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		...RADIUS_STATES,
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'loading', props: { loading: true } },
		{ name: 'pressed', props: { pressed: true } },
		{ name: 'pressed outline', props: { pressed: true, variant: 'outline' } },
	],
};
