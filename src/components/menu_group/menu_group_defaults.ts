/** The props of `MenuGroup` that `UIProvider` can set for every menu group below it. */
export type MenuGroupDefaults = {
	/** Strips the label's built-in styling and spacing. */
	unstyled?: boolean;
	/** Class on the label, the only part of the group that carries any skin. */
	className?: string;
	/** Class on the `role="group"` element around the label and the items. */
	wrapperClassName?: string;
};
