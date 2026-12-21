/**
 * The classes that draw a navigation item. Every drawing styles the same
 * elements, so an item can change drawing without being mounted again.
 */
export type NavItemDrawing = Readonly<{
	layoutClasses: string;
	/** Dropped by `unstyled`, like `pillStyleClasses`. */
	styleClasses: string;
	/** Dropped by `unstyled`: what a `<button>` needs to look like a link. */
	buttonResetClasses: string;
	pillLayoutClasses: string;
	pillStyleClasses: string;
	badgeClasses: string;
	labelClasses: string;
	iconClasses: string;
	/** The initial of the label, drawn when an item has neither an icon nor an avatar. */
	initialClasses: string;
}>;
