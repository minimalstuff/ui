import type { BadgeDefaults } from '#components/badge/badge';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

const VARIANTS = ['solid', 'outline', 'subtle'] as const;
const COLORS = [
	'primary',
	'neutral',
	'danger',
	'success',
	'warning',
	'info',
] as const;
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

const COUNT_STATES: readonly ComponentState<BadgeDefaults>[] = SIZES.map(
	(size) => ({ name: `count ${size}`, props: { shape: 'count', size } })
);

export const BADGE_STATES: StateManifest<BadgeDefaults> = {
	component: 'Badge',
	pseudoStates: ['hover', 'active'],
	states: [
		...LOOKS,
		...SIZE_STATES,
		...COUNT_STATES,
		{ name: 'count radius sm', props: { shape: 'count', radius: 'sm' } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
