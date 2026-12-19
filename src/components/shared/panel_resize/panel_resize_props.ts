/** The resize props that `UIProvider` can set for every resizable panel of one type. */
export type PanelResizeDefaults = {
	/** Smallest width in px the panel can be resized to. 280 when absent. */
	minWidth?: number;
	/** Largest width in px the panel can be resized to, itself capped at the viewport width minus 48px. 720 when absent. */
	maxWidth?: number;
	/** Class on the resize handle, the strip along the edge facing the page. */
	resizeHandleClassName?: string;
};

/** The controlled width of a resizable panel: the app stores it, the library never does. */
export type PanelResizeControl = {
	/** Width in px, kept within `minWidth` and `maxWidth`. It wins over `size`; `undefined` gives the width of `size`. */
	width?: number;
	/**
	 * Makes the panel resizable from 640px of viewport width up: a handle runs
	 * along the edge facing the page. Called once when a drag is released, on
	 * each keyboard step, and after a click on the grip, which goes to the next
	 * of the minimum, default and maximum widths. `undefined` means back to the
	 * default width (double-click): forget the stored value.
	 */
	onWidthChange?: (width: number | undefined) => void;
};
