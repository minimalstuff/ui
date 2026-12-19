import type { PanelResizeDefaults } from '#components/shared/panel_resize/panel_resize_props';
import { type Radius } from '#components/shared/radius';
import {
	type SidePanelOverlayBelow,
	type SidePanelSide,
	type SidePanelSize,
} from '#components/side_panel/side_panel_styles';

/** The props of `SidePanel` that `UIProvider` can set for every side panel. */
export type SidePanelDefaults = PanelResizeDefaults & {
	/** The edge of the page the panel is docked to. */
	side?: SidePanelSide;
	/** Fixed width: `sm` 360px, `md` 420px, `lg` 520px, never wider than its container. */
	size?: SidePanelSize;
	/** The width below which the panel covers the page (fixed, with a shadow, sliding in) instead of sitting in the layout flow: `xl` is 1280px, `lg` 1024px, `never` keeps it in the flow at every width. It has no backdrop, so below the breakpoint it hides part of the page: do not open it by default there. */
	overlayBelow?: SidePanelOverlayBelow;
	/** UnoCSS icon class of the collapse button, for example `i-tabler-layout-sidebar-left-collapse`. Absent, it is a chevron pointing toward `side`. */
	collapseIcon?: string;
	/** Applied to the corners on the edge facing the page only. Absent, it reads the `edge` family (`--ms-radius-edge`). */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `<aside>`. It carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can style the exit. A `transform` on the open panel makes it the containing block of `position: fixed` descendants: keep it off the open state. Set the width through the `--ms-side-panel-width-*` hooks, as a length: a width set here, or a percentage, rewraps the content while the column moves. */
	panelClassName?: string;
	/** Class on the title row, which holds the title, the actions and the collapse button. */
	headerClassName?: string;
	/** Class on the pinned footer element. */
	footerClassName?: string;
	/** Class on the collapse button. */
	collapseButtonClassName?: string;
	/** Strips the library's visual styling (surface, border, shadow, radius, slide transition, header and body typography and padding), keeping the layout, `side`, `size`, `overlayBelow`, scrolling and behaviour. `radius` is ignored. */
	unstyled?: boolean;
};
