import { type Radius } from '#components/shared/radius';

/** The props of `ContextMenu` that `UIProvider` can set for every context menu below it. */
export type ContextMenuDefaults = {
	/** Corner radius. Absent, it reads the `floating` family (`--ms-radius-floating`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Class on the area that opens the menu. */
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
