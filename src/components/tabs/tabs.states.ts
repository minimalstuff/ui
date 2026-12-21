import type { TabsDefaults } from '#components/tabs/tabs';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type TabsState = TabsDefaults & {
	selectedIndex?: number;
	hasDisabledTab?: boolean;
	hasIcons?: boolean;
	hasBadge?: boolean;
};

const VARIANTS = ['line', 'segmented'] as const;
const ORIENTATIONS = ['horizontal', 'vertical'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const ORIENTATION_STATES: readonly ComponentState<TabsState>[] =
	VARIANTS.flatMap((variant) =>
		ORIENTATIONS.map((orientation) => ({
			name: `${variant} ${orientation}`,
			props: { variant, orientation },
		}))
	);

const SIZE_STATES: readonly ComponentState<TabsState>[] = VARIANTS.flatMap(
	(variant) =>
		SIZES.map((size) => ({
			name: `${variant} size ${size}`,
			props: { variant, size },
		}))
);

const CONTENT_STATES: readonly ComponentState<TabsState>[] = VARIANTS.flatMap(
	(variant) => [
		{
			name: `${variant} second selected`,
			props: { variant, selectedIndex: 1 },
		},
		{
			name: `${variant} disabled tab`,
			props: { variant, hasDisabledTab: true },
		},
		{ name: `${variant} with icons`, props: { variant, hasIcons: true } },
		{ name: `${variant} with badge`, props: { variant, hasBadge: true } },
		{ name: `${variant} full width`, props: { variant, fullWidth: true } },
	]
);

export const TABS_STATES: StateManifest<TabsState> = {
	component: 'Tabs',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...ORIENTATION_STATES,
		...SIZE_STATES,
		...CONTENT_STATES,
		{
			name: 'segmented radius full',
			props: { variant: 'segmented', radius: 'full' },
		},
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
