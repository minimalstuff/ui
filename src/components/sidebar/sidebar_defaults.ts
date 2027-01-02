import type { PanelResizeDefaults } from '#components/shared/panel_resize/panel_resize_props';
import { type Radius } from '#components/shared/radius';
import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { type SidebarRailSize } from '#components/sidebar/sidebar_rail_size';
import { type SidebarSide } from '#components/sidebar/sidebar_side';

/** The props of `Sidebar` and `SidebarProvider` that `UIProvider` can set for every sidebar. */
export type SidebarDefaults = PanelResizeDefaults & {
	/** Read by `SidebarProvider`. `md` when omitted. */
	overlayBelow?: SidebarOverlayBelow;
	/** Read by `SidebarProvider`: window width, in px, below which the column collapses by itself. Never when omitted. */
	collapseBelow?: number;
	/** `hidden` when omitted. */
	collapsed?: SidebarCollapsedMode;
	/** The size of a column collapsed to a `rail`. `md` when omitted; `sm` is thinner, highlights the whole entry, wraps labels on two lines and shows the cut ones in a tooltip. */
	railSize?: SidebarRailSize;
	/** Whether the entries of a column collapsed to `icons` show their label in a tooltip, and those of a `sm` rail their cut label. `true` when omitted. */
	collapsedTooltips?: boolean;
	/** The edge of the page the sidebar is on. `left` when omitted. */
	side?: SidebarSide;
	/** Applied to the corners on the edge facing the page only. Absent, it reads the `edge` family (`--ms-radius-edge`). */
	radius?: Radius;
	/** Class on the column that sits in the page. */
	className?: string;
	/** Class on the area above the content, in the page and over it. */
	headerClassName?: string;
	/** Class on the content, in the page and over it. */
	contentClassName?: string;
	/** Class on the area below the content, in the page and over it. */
	footerClassName?: string;
	/** Class on the dialog panel of the small screen. */
	overlayClassName?: string;
	/** Class on the backdrop of the small screen. */
	backdropClassName?: string;
	/** Class on the close button of the small screen. */
	closeButtonClassName?: string;
	/** Strips the library's visual styling, keeping the layout, the width, the scrolling and the behaviour. */
	unstyled?: boolean;
};
