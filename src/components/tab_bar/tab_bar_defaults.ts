/** The props of `TabBar` that `UIProvider` can set for every tab bar below it. */
export type TabBarDefaults = {
	/** Strips the surface, border and padding, keeping the equal-width column layout. */
	unstyled?: boolean;
	/** Class on the tab bar, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
