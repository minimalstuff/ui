/** The props of `Switch` that `UIProvider` can set for every switch below it. */
export type SwitchDefaults = {
	unstyled?: boolean;
	fullWidth?: boolean;
	/** Class on the track. */
	className?: string;
	/** Class on the element around the track, the label, the description and the error. */
	wrapperClassName?: string;
};
