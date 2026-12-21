import type { MenuAlign } from '#components/menu/menu_align';
import type { MenuSide } from '#components/menu/menu_defaults';
import type { Radius } from '#components/shared/radius';
import type { SidebarProps } from '#components/sidebar/sidebar';
import type { SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import type { SidebarToggleDefaults } from '#components/sidebar/sidebar_toggle_defaults';

/** What the entries of the demo show. */
export type SidebarDemoEntryArgs = {
	showCounters: boolean;
	showActions: boolean;
	sectionTitle: string;
	entryRadius?: Radius | undefined;
	entryUnstyled: boolean;
	sectionUnstyled: boolean;
	showFoldButton: boolean;
	hasAvatar: boolean;
	menuSide?: MenuSide | undefined;
	menuAlign: MenuAlign;
};

type SidebarDemoColumnArgs = Pick<
	SidebarProps,
	| 'label'
	| 'side'
	| 'collapsed'
	| 'collapsedTooltips'
	| 'minWidth'
	| 'maxWidth'
	| 'radius'
	| 'as'
	| 'unstyled'
	| 'className'
	| 'headerClassName'
	| 'contentClassName'
	| 'footerClassName'
	| 'overlayClassName'
	| 'backdropClassName'
	| 'closeButtonClassName'
	| 'resizeHandleClassName'
>;

/** Everything the controls of the Sidebar documentation can change. */
export type SidebarDemoArgs = SidebarDemoColumnArgs &
	SidebarDemoEntryArgs & {
		overlayBelow: SidebarOverlayBelow;
		initiallyOpen: boolean;
		isResizable: boolean;
		toggleVariant?: SidebarToggleDefaults['variant'] | undefined;
		toggleColor?: SidebarToggleDefaults['color'] | undefined;
		toggleSize?: SidebarToggleDefaults['size'] | undefined;
		toggleRadius?: Radius | undefined;
		toggleUnstyled: boolean;
	};

/** What the examples start from; each one overrides what it shows. */
export const DEFAULT_DEMO_ARGS = {
	label: 'Main',
	side: 'left',
	collapsed: 'hidden',
	collapsedTooltips: true,
	isResizable: false,
	minWidth: 200,
	maxWidth: 500,
	as: 'nav',
	unstyled: false,
	overlayBelow: 'md',
	initiallyOpen: true,
	showCounters: true,
	showActions: true,
	sectionTitle: 'Shortcuts',
	sectionUnstyled: false,
	entryUnstyled: false,
	showFoldButton: true,
	hasAvatar: true,
	menuAlign: 'end',
	toggleUnstyled: false,
} satisfies SidebarDemoArgs;

/** A column folded to `icons`, in a preview tall enough for its entries. */
export const FOLDED_DEMO_ARGS = {
	...DEFAULT_DEMO_ARGS,
	label: 'Workspace',
	collapsed: 'icons',
	overlayBelow: 'never',
	initiallyOpen: false,
} satisfies SidebarDemoArgs;
