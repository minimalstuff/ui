/** The props of `MenuSeparator` that `UIProvider` can set for every separator below it. */
export type MenuSeparatorDefaults = {
	/** Strips the line and its vertical spacing. */
	unstyled?: boolean;
	/** Class on the separator, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
