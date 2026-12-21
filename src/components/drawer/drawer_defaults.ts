import {
	type DrawerSide,
	type DrawerSize,
} from '#components/drawer/drawer_styles';
import type { PanelResizeDefaults } from '#components/shared/panel_resize/panel_resize_props';
import { type Radius } from '#components/shared/radius';

/** The props of `Drawer` that `UIProvider` can set for every drawer. */
export type DrawerDefaults = PanelResizeDefaults & {
	/** Width of the panel from the `sm` breakpoint up: 360, 420 or 520px for `sm`, `md` and `lg`. `md` when absent. */
	size?: DrawerSize;
	/** The edge of the viewport the panel is attached to. */
	side?: DrawerSide;
	/** Applied to the corners on the edge facing the page only. Absent, it reads the `edge` family (`--ms-radius-edge`). */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. Put your own transitions behind `motion-reduce:` variants, since `unstyled` drops the library's reduced-motion handling along with its animations. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Class on the title row, which holds the title and the close button. */
	headerClassName?: string;
	/** Class on the pinned footer element. */
	footerClassName?: string;
	/** Class on the close button. */
	closeButtonClassName?: string;
	/** Strips the library's visual styling (background, shadow, radius, slide transition, backdrop tint, header and body typography and padding), keeping layout, `side`, `size`, scrolling and behaviour. `radius` is ignored. The close button keeps a 24px minimum target size. */
	unstyled?: boolean;
};
