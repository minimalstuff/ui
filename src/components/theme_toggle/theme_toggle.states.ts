import type { ThemeToggleDefaults } from '#components/theme_toggle/theme_toggle';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

const VARIANTS = ['solid', 'outline', 'ghost', 'subtle'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const LOOKS: readonly ComponentState<ThemeToggleDefaults>[] = VARIANTS.map(
	(variant) => ({ name: variant, props: { variant } })
);

const SIZE_STATES: readonly ComponentState<ThemeToggleDefaults>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

const RADIUS_STATES: readonly ComponentState<ThemeToggleDefaults>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const THEME_TOGGLE_STATES: StateManifest<ThemeToggleDefaults> = {
	component: 'ThemeToggle',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		...SIZE_STATES,
		...RADIUS_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
