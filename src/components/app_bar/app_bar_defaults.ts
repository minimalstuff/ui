import type { AppBarStackBelow } from '#components/app_bar/app_bar_stack_below';

/** The props of `AppBar` that `UIProvider` can set for every app bar below it. */
export type AppBarDefaults = {
	/** `sm`, the default, is a thin bar (32px minimum, small text); `md` is about 48px tall with `sm` text and vertical padding, to hold 32px controls. */
	size?: 'sm' | 'md';
	/** Below this width, the title moves to its own full-width row under `start` and `end`. `never`, the default, keeps it in the middle. Without a `start` or an `end`, the bar does not stack. The title is shown last but stays second in the DOM, so keep it non-interactive (text) when stacking, or keyboard focus jumps between the rows. */
	stackBelow?: AppBarStackBelow;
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
