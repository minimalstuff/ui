/** The props of `Switch` that `UIProvider` can set for every switch below it. */
export type SwitchDefaults = {
	/** Strips the built-in track and thumb styling: your classes draw them. */
	unstyled?: boolean;
	/** Stretches the wrapper to the full width of its container. */
	fullWidth?: boolean;
	/** Class on the track. */
	className?: string;
	/** Class on the element around the track, the label, the description and the error. */
	wrapperClassName?: string;
};
