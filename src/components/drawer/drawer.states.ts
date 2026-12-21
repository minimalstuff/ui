import type { DrawerDefaults } from '#components/drawer/drawer';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type DrawerState = DrawerDefaults & {
	label: string;
	hasFooter?: boolean;
	isDismissible?: boolean;
	isResizable?: boolean;
};

const UNSTYLED_PANEL_CLASS = 'bg-white text-gray-900';

function createState(
	name: string,
	props: Readonly<Omit<DrawerState, 'label'>>
): ComponentState<DrawerState> {
	return { name, props: { label: name, ...props } };
}

/** Each state combines several variants: every one stays on screen, and the style check walks every element of every dialog. */
export const DRAWER_STATES: StateManifest<DrawerState> = {
	component: 'Drawer',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		createState('open right sm with footer', {
			side: 'right',
			size: 'sm',
			hasFooter: true,
		}),
		createState('open right md radius xl', {
			side: 'right',
			size: 'md',
			radius: 'xl',
		}),
		createState('open right lg not dismissible', {
			side: 'right',
			size: 'lg',
			isDismissible: false,
		}),
		createState('open left sm radius xl', {
			side: 'left',
			size: 'sm',
			radius: 'xl',
		}),
		createState('open left md', { side: 'left', size: 'md' }),
		createState('open left lg radius none', {
			side: 'left',
			size: 'lg',
			radius: 'none',
		}),
		createState('open right resizable', { side: 'right', isResizable: true }),
		createState('open left resizable', { side: 'left', isResizable: true }),
		createState('open right unstyled with footer', {
			unstyled: true,
			hasFooter: true,
			panelClassName: UNSTYLED_PANEL_CLASS,
		}),
		createState('open left unstyled', {
			side: 'left',
			unstyled: true,
			panelClassName: UNSTYLED_PANEL_CLASS,
		}),
	],
};
