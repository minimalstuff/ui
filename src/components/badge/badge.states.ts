import type { BadgeDefaults } from '#components/badge/badge';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

const VARIANTS = ['solid', 'outline', 'subtle'] as const;
const COLORS = ['primary', 'neutral', 'danger', 'success', 'warning'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const LOOKS: readonly ComponentState<BadgeDefaults>[] = VARIANTS.flatMap(
	(variant) =>
		COLORS.map((color) => ({
			name: `${variant} ${color}`,
			props: { variant, color },
		}))
);

const SIZE_STATES: readonly ComponentState<BadgeDefaults>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

export const BADGE_STATES: StateManifest<BadgeDefaults> = {
	component: 'Badge',
	pseudoStates: ['hover', 'active'],
	states: [
		...LOOKS,
		...SIZE_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
