import { type Radius } from '#components/shared/radius';

/** The props of `MenuItem` that `UIProvider` can set for every menu item below it, whether it is a button or a link. */
export type MenuItemDefaults = {
	/**
	 * Rounds the row, which shows on its hover and focus background. Absent, it
	 * reads the `item` family (`--ms-radius-item`, square corners by default).
	 * Ignored when `unstyled`.
	 */
	radius?: Radius;
	/**
	 * Strips the row's visual styling (padding, text colour and size, hover and
	 * focus backgrounds, icon and trailing colours) and keeps its layout, the
	 * disabled behaviour. The library's focus outline is removed, so the browser's
	 * native focus indicator applies. Don't add `outline-none` through `className`
	 * without your own `focus-visible:` indicator (WCAG 2.4.7). Style the row
	 * through `className`.
	 */
	unstyled?: boolean;
	/** Class on the row, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
