import {
	type PopoverAlign,
	type PopoverSide,
} from '#components/popover/popover_placement';
import { type Radius } from '#components/shared/radius';

/** The props of `Popover` that `UIProvider` can set for every popover below it. */
export type PopoverDefaults = {
	/** Side of the trigger the panel opens on. */
	side?: PopoverSide;
	/** Alignment of the panel along the trigger. */
	align?: PopoverAlign;
	/** Corner radius. Absent, it reads the `floating` family (`--ms-radius-floating`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Class on the wrapper `<span>` around the trigger. */
	className?: string;
	/**
	 * Strips the panel's visual styling (border, background, shadow, blur,
	 * padding, radius, width bounds and the open/close animation). Positioning
	 * and the keyboard and focus handling stay. `radius` is ignored.
	 */
	unstyled?: boolean;
	/**
	 * Styles the floating panel (`role="dialog"`), with or without `unstyled`.
	 * Its position comes from inline floating styles: don't set
	 * `position`, `top` or `left` on it.
	 */
	panelClassName?: string;
};
