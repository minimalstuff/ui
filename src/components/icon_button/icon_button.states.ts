import type { IconButtonDefaults } from '#components/icon_button/icon_button';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type IconButtonState = IconButtonDefaults & {
	disabled?: boolean;
	'aria-disabled'?: boolean;
	pressed?: boolean;
	children?: string;
	tooltip?: boolean;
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

const LOOKS: readonly ComponentState<IconButtonState>[] = VARIANTS.flatMap(
	(variant) =>
		COLORS.map((color) => ({
			name: `${variant} ${color}`,
			props: { variant, color },
		}))
);

const PRESSED_LOOKS: readonly ComponentState<IconButtonState>[] = COLORS.map(
	(color) => ({
		name: `pressed ${color}`,
		props: { pressed: true, color },
	})
);

const SIZE_STATES: readonly ComponentState<IconButtonState>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

const RADIUS_STATES: readonly ComponentState<IconButtonState>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const ICON_BUTTON_STATES: StateManifest<IconButtonState> = {
	component: 'IconButton',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		...PRESSED_LOOKS,
		...SIZE_STATES,
		...RADIUS_STATES,
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'aria-disabled', props: { 'aria-disabled': true } },
		{ name: 'with label', props: { children: 'Settings' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'with tooltip', props: { tooltip: true } },
	],
};
