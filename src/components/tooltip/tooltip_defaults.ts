import { type Radius } from '#components/shared/radius';
import { type TooltipPosition } from '#components/tooltip/tooltip_position';

/** The props of `Tooltip` that `UIProvider` can set for every tooltip below it. */
export type TooltipDefaults = {
	/** Side of the trigger the tooltip opens on. */
	position?: TooltipPosition;
	/** Corner radius. Absent, it reads the `floating` family (`--ms-radius-floating`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/**
	 * Strips the bubble's visual styling (background, text colour and size,
	 * padding, radius, shadow, enter animation) and removes the arrow.
	 * Positioning, `data-state` and the hover handling stay. `radius` is
	 * ignored.
	 */
	unstyled?: boolean;
	/** Styles the bubble (`role="tooltip"`), with or without `unstyled`. */
	panelClassName?: string;
	/** Class on the wrapper `<span>` around the trigger. */
	className?: string;
};
