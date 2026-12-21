/** The props of `NavRail` that `UIProvider` can set for every navigation rail below it. */
export type NavRailDefaults = {
	/** Strips the surface, border, padding and spacing, keeping the width, the column layout and the scrolling. */
	unstyled?: boolean;
	/** Class on the rail, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
