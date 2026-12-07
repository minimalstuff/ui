import { type MenuAlign } from '#components/menu/menu_align';
import { type MenuSide } from '#components/menu/menu_defaults';
import { type Radius } from '#components/shared/radius';

/** The props of `NavRailMenu` that `UIProvider` can set for every rail menu below it. */
export type NavRailMenuDefaults = {
	/** Side of the button the menu opens on. Absent, `right`: it opens beside the rail, over the page. */
	side?: MenuSide;
	/** Alignment of the menu along that side. Absent, `end`: its bottom edge lines up with the button, which suits a `footer`. */
	align?: MenuAlign;
	/** Corners of the pill behind the icon. Absent, it reads the `pill` family (`--ms-radius-pill`). */
	radius?: Radius;
	/** Strips colours, pill, typography and the native button reset from the button, keeping the column layout and the icon size. The menu panel is styled by `panelClassName`. */
	unstyled?: boolean;
	/** Class on the button, like `className` on `NavRailButton`. */
	className?: string;
	/** Styles the floating menu panel (`role="menu"`). Its position comes from inline floating styles: don't set `position`, `top` or `left` on it. */
	panelClassName?: string;
};
