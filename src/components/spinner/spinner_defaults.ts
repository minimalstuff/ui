import { type ControlSize } from '#components/shared/sizes';

export type SpinnerShape = 'dots' | 'ring';

/** The props of `Spinner` that `UIProvider` can set for every spinner below it. */
export type SpinnerDefaults = {
	/** Icon and text size. */
	size?: ControlSize;
	/** `dots` (default) or `ring`, a spinning ring. */
	shape?: SpinnerShape;
	/** Strips the built-in layout, text size and icon size; size the icon with `iconClassName`. */
	unstyled?: boolean;
	/** Class on the root. */
	className?: string;
	/** Class on the icons: the ring, or the animated dots and their static replacement. */
	iconClassName?: string;
	/** Class on the visible label. */
	labelClassName?: string;
};
