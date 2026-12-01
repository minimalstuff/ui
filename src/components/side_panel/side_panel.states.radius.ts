import type { SidePanelDefaults } from '#components/side_panel/side_panel_defaults';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type SidePanelRadiusState = SidePanelDefaults & { label: string };

const SIDES = ['right', 'left'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const RADIUS_STATES: readonly ComponentState<SidePanelRadiusState>[] =
	SIDES.flatMap((side) =>
		RADII.map((radius) => {
			const name = `${side} radius ${radius}`;
			return { name, props: { label: name, side, radius } };
		})
	);

/** Every radius step on both sides: each reaches its own inner-edge corner class. */
export const SIDE_PANEL_RADIUS_STATES: StateManifest<SidePanelRadiusState> = {
	component: 'SidePanel',
	pseudoStates: [],
	states: RADIUS_STATES,
};
