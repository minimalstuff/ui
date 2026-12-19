const DEFAULT_MIN_WIDTH_PX = 280;
const DEFAULT_MAX_WIDTH_PX = 720;
/** Left of the page that a panel never covers. */
const VIEWPORT_GUTTER_PX = 48;
const SAME_WIDTH_TOLERANCE_PX = 0.5;

export type PanelWidthBounds = {
	min: number;
	max: number;
};

type BoundsParams = {
	minWidth: number | undefined;
	maxWidth: number | undefined;
	viewportWidth: number | null;
};

export function getPanelWidthBounds({
	minWidth = DEFAULT_MIN_WIDTH_PX,
	maxWidth = DEFAULT_MAX_WIDTH_PX,
	viewportWidth,
}: Readonly<BoundsParams>): PanelWidthBounds {
	const viewportCap =
		viewportWidth === null
			? Number.POSITIVE_INFINITY
			: viewportWidth - VIEWPORT_GUTTER_PX;
	const max = Math.min(maxWidth, viewportCap);
	return { min: Math.min(minWidth, max), max };
}

export function clampPanelWidth(
	width: number,
	{ min, max }: Readonly<PanelWidthBounds>
): number {
	return Math.min(Math.max(width, min), max);
}

type NextWidthParams = {
	currentWidth: number;
	defaultWidth: number;
	bounds: PanelWidthBounds;
};

/**
 * The stop after `currentWidth` among minimum, default and maximum, going back
 * to the minimum after the maximum. `undefined` when that stop is the default.
 */
export function getNextPanelWidth({
	currentWidth,
	defaultWidth,
	bounds,
}: Readonly<NextWidthParams>): number | undefined {
	const stops = [bounds.min, clampPanelWidth(defaultWidth, bounds), bounds.max];
	const nextWidth =
		stops.find((stop) => stop > currentWidth + SAME_WIDTH_TOLERANCE_PX) ??
		bounds.min;
	return nextWidth === defaultWidth ? undefined : nextWidth;
}
