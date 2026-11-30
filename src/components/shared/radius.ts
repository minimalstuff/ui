export type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * The default radius of a group of components, read from `--ms-radius-<family>`
 * when a component's `radius` prop is absent.
 */
export type RadiusFamily =
	| 'control'
	| 'selector'
	| 'item'
	| 'floating'
	| 'panel'
	| 'dialog'
	| 'tag'
	| 'mark'
	| 'pill'
	| 'edge';

const RADIUS_CLASSES: Record<Radius, string> = {
	none: 'ms-rounded-none',
	sm: 'ms-rounded-sm',
	md: 'ms-rounded-md',
	lg: 'ms-rounded-lg',
	xl: 'ms-rounded-xl',
	full: 'ms-rounded-full',
};

const RADIUS_FAMILY_CLASSES: Record<RadiusFamily, string> = {
	control: 'ms-rounded-control',
	selector: 'ms-rounded-selector',
	item: 'ms-rounded-item',
	floating: 'ms-rounded-floating',
	panel: 'ms-rounded-panel',
	dialog: 'ms-rounded-dialog',
	tag: 'ms-rounded-tag',
	mark: 'ms-rounded-mark',
	pill: 'ms-rounded-pill',
	edge: 'ms-rounded-edge',
};

/**
 * Panels are taller than they are round: `rounded-full` would bow their sides
 * into an ellipse, so the panel scale caps at the largest corner that still
 * reads as a rectangle.
 */
const PANEL_RADIUS_CLASSES: Record<Radius, string> = {
	...RADIUS_CLASSES,
	full: RADIUS_CLASSES.lg,
};

/** The class of an explicit radius step, or of the family when the prop is absent. */
export function getRadiusClass(
	radius: Radius | undefined,
	family: RadiusFamily
): string {
	if (radius === undefined) return RADIUS_FAMILY_CLASSES[family];
	return RADIUS_CLASSES[radius];
}

/**
 * A button inside a panel follows the panel's radius: an explicit `radius`
 * reaches it as a prop, and while the panel uses its family the button takes
 * the same family through this important class, which wins over the button's
 * own control family.
 */
export function getPanelFollowerClass(
	radius: Radius | undefined
): string | undefined {
	if (radius === undefined) return '!ms-rounded-panel';
	return undefined;
}

/** Like `getRadiusClass`, for a panel: an explicit `full` caps at `lg`. */
export function getPanelRadiusClass(
	radius: Radius | undefined,
	family: RadiusFamily
): string {
	if (radius === undefined) return RADIUS_FAMILY_CLASSES[family];
	return PANEL_RADIUS_CLASSES[radius];
}
