import { type MenuAlign } from '#components/menu/menu_align';
import { type Radius } from '#components/shared/radius';

export type MenuSide = 'top' | 'bottom' | 'left' | 'right';

/** The props of `Menu` that `UIProvider` can set for every menu below it. */
export type MenuDefaults = {
	/** Side of the trigger the panel opens on; it flips to the opposite side when there is no room. */
	side?: MenuSide;
	/** Alignment of the panel along the trigger's edge. */
	align?: MenuAlign;
	/** Corner radius. Absent, it reads the `floating` family (`--ms-radius-floating`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Class on the wrapper `<span>` around the trigger. */
	className?: string;
	/**
	 * Strips the panel's visual styling (border, background, shadow, blur,
	 * padding, radius, width bounds and the open/close animation). Positioning,
	 * the backdrop and the keyboard handling stay. `radius` is ignored.
	 */
	unstyled?: boolean;
	/**
	 * Styles the floating panel (`role="menu"`), with or without `unstyled`.
	 * Its position comes from inline floating styles: don't set
	 * `position`, `top` or `left` on it.
	 */
	panelClassName?: string;
};
