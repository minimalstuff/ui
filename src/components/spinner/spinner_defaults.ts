import { type ControlSize } from '#components/shared/sizes';

/** The props of `Spinner` that `UIProvider` can set for every spinner below it. */
export type SpinnerDefaults = {
	size?: ControlSize;
	/** Strips the built-in layout, text size and icon size; size the icon with `iconClassName`. */
	unstyled?: boolean;
	className?: string;
	/** Class on the two icons (the animated one and the static one). */
	iconClassName?: string;
	/** Class on the visible label. */
	labelClassName?: string;
};
