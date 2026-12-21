import { type MenuAlign } from '#components/menu/menu_align';
import { type MenuSide } from '#components/menu/menu_defaults';
import { type Radius } from '#components/shared/radius';

/** The props of `SidebarMenu` that `UIProvider` can set for every sidebar menu below it. */
export type SidebarMenuDefaults = {
	/** Corners of the highlight, of the pill on a rail. Absent, it reads the `control` family, `pill` on a rail. */
	radius?: Radius;
	/** Strips colours, highlight and typography of the button and of its menu. */
	unstyled?: boolean;
	/** Class on the button of the entry. */
	className?: string;
	/** Where the menu opens. Away from the edge of the sidebar when omitted, above the button over the page. */
	side?: MenuSide;
	/** `end` when omitted. */
	align?: MenuAlign;
	/** Styles the floating menu panel (`role="menu"`). Its position comes from inline floating styles: don't set `position`, `top` or `left` on it. */
	panelClassName?: string;
};
