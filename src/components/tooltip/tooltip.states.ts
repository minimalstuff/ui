import type { TooltipDefaults } from '#components/tooltip/tooltip';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type TooltipState = TooltipDefaults & {
	hoverable?: boolean;
};

const POSITIONS = ['top', 'bottom', 'left', 'right'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const POSITION_STATES: readonly ComponentState<TooltipState>[] = POSITIONS.map(
	(position) => ({ name: `open position ${position}`, props: { position } })
);

const RADIUS_STATES: readonly ComponentState<TooltipState>[] = RADII.map(
	(radius) => ({ name: `open radius ${radius}`, props: { radius } })
);

export const TOOLTIP_STATES: StateManifest<TooltipState> = {
	component: 'Tooltip',
	pseudoStates: [],
	states: [
		...POSITION_STATES,
		...RADIUS_STATES,
		{ name: 'open hoverable', props: { hoverable: true } },
		{
			name: 'open unstyled',
			props: { unstyled: true, panelClassName: 'bg-gray-900 text-white' },
		},
	],
};
