import type { SidePanelDefaults } from '#components/side_panel/side_panel';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type SidePanelState = SidePanelDefaults & {
	label: string;
	isOpen?: boolean;
	hasFooter?: boolean;
	hasActions?: boolean;
	isResizable?: boolean;
	focusOnOpen?: boolean;
	collapseLabel?: string;
};

const SIDES = ['right', 'left'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;
const BREAKPOINTS = ['lg', 'xl', 'never'] as const;

function createState(
	name: string,
	props: Readonly<Omit<SidePanelState, 'label'>>
): ComponentState<SidePanelState> {
	return { name, props: { label: name, isOpen: true, ...props } };
}

const BREAKPOINT_STATES = BREAKPOINTS.flatMap((overlayBelow, breakpointIndex) =>
	SIDES.flatMap((side, sideIndex) => {
		const size = SIZES[(breakpointIndex + sideIndex) % SIZES.length];
		return [
			createState(`${side} ${size} overlay below ${overlayBelow}`, {
				side,
				size,
				overlayBelow,
			}),
			createState(`${side} closed overlay below ${overlayBelow}`, {
				side,
				overlayBelow,
				isOpen: false,
			}),
		];
	})
);

export const SIDE_PANEL_STATES: StateManifest<SidePanelState> = {
	component: 'SidePanel',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...BREAKPOINT_STATES,
		createState('with footer radius xl', { hasFooter: true, radius: 'xl' }),
		createState('left radius none', { side: 'left', radius: 'none' }),
		createState('right resizable', {
			overlayBelow: 'never',
			isResizable: true,
		}),
		createState('left resizable', {
			side: 'left',
			overlayBelow: 'never',
			isResizable: true,
		}),
		createState('unstyled with footer', { unstyled: true, hasFooter: true }),
	],
};
