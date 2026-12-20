/** The props of `AppBar` that `UIProvider` can set for every app bar below it. */
export type AppBarDefaults = {
	/** Class on the left slot. */
	startClassName?: string;
	/** Class on the centred title. */
	titleClassName?: string;
	/** Class on the right slot. */
	endClassName?: string;
	/** Strips the library's styling: the grid, the border, the surface and the text colour. */
	unstyled?: boolean;
	/** Class on the `<header>`. */
	className?: string;
};
