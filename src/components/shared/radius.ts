export type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export const RADIUS_CLASSES: Record<Radius, string> = {
	none: 'ms-rounded-none',
	sm: 'ms-rounded-sm',
	md: 'ms-rounded-md',
	lg: 'ms-rounded-lg',
	xl: 'ms-rounded-xl',
	full: 'ms-rounded-full',
};

/**
 * Panels are taller than they are round: `rounded-full` would bow their sides
 * into an ellipse, so the panel scale caps at the largest corner that still
 * reads as a rectangle.
 */
export const PANEL_RADIUS_CLASSES: Record<Radius, string> = {
	...RADIUS_CLASSES,
	full: RADIUS_CLASSES.lg,
};
