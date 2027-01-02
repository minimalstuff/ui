import type { SidebarDefaults } from '#components/sidebar/sidebar_defaults';
import type {
	ComponentState,
	StateManifest,
} from '#testing/states/state_manifest.ts';

export type SidebarState = SidebarDefaults & {
	label: string;
	isOpen?: boolean;
	hasHeaderAndFooter?: boolean;
	isResizable?: boolean;
	as?: 'nav' | 'aside';
};

const SIDES = ['left', 'right'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

function createState(
	name: string,
	props: Readonly<Omit<SidebarState, 'label'>>
): ComponentState<SidebarState> {
	return { name, props: { label: name, ...props } };
}

const RADIUS_STATES = SIDES.flatMap((side) =>
	RADII.map((radius) =>
		createState(`${side} radius ${radius}`, { side, radius })
	)
);

const SIDE_STATES = SIDES.flatMap((side) => [
	createState(`${side} header and footer`, { side, hasHeaderAndFooter: true }),
	createState(`${side} collapsed`, { side, isOpen: false }),
	createState(`${side} resizable`, { side, isResizable: true }),
]);

const NARROWED_STATES = SIDES.flatMap((side) =>
	(['icons', 'rail'] as const).map((collapsed) =>
		createState(`${side} ${collapsed}`, { side, collapsed, isOpen: false })
	)
);

const FINE_RAIL_STATES = SIDES.map((side) =>
	createState(`${side} sm rail`, {
		side,
		collapsed: 'rail',
		railSize: 'sm',
		isOpen: false,
		hasHeaderAndFooter: true,
	})
);

export const SIDEBAR_STATES: StateManifest<SidebarState> = {
	component: 'Sidebar',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...SIDE_STATES,
		...NARROWED_STATES,
		...FINE_RAIL_STATES,
		createState('column from md', { overlayBelow: 'md' }),
		createState('column from lg', { overlayBelow: 'lg' }),
		createState('column from xl', { overlayBelow: 'xl' }),
		...RADIUS_STATES,
		createState('unstyled', { unstyled: true, hasHeaderAndFooter: true }),
	],
};
