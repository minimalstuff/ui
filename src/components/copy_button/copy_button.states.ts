import type { CopyButtonDefaults } from '#components/copy_button/copy_button';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

const VARIANTS = ['solid', 'outline', 'ghost', 'subtle'] as const;
const COLORS = ['primary', 'neutral', 'danger', 'success', 'warning'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const LOOKS: readonly ComponentState<CopyButtonDefaults>[] = VARIANTS.flatMap(
	(variant) =>
		COLORS.map((color) => ({
			name: `${variant} ${color}`,
			props: { variant, color },
		}))
);

const SIZE_STATES: readonly ComponentState<CopyButtonDefaults>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

const RADIUS_STATES: readonly ComponentState<CopyButtonDefaults>[] = RADII.map(
	(radius) => ({ name: `radius ${radius}`, props: { radius } })
);

export const COPY_BUTTON_STATES: StateManifest<CopyButtonDefaults> = {
	component: 'CopyButton',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		...SIZE_STATES,
		...RADIUS_STATES,
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
