import { type MenuAlign } from '#components/menu/menu_align';
import { type ButtonStyle } from '#components/shared/button_style';
import { type ControlSize } from '#components/shared/sizes';

/**
 * The props of `SplitButton` that `UIProvider` can set for every split button
 * below it. Both halves follow these defaults, never the `Button` or
 * `IconButton` ones.
 */
export type SplitButtonDefaults = {
	/** Size of both halves. */
	size?: ControlSize | undefined;
	/** Which edge of the chevron button the menu lines up with. Defaults to `end`. */
	menuAlign?: MenuAlign | undefined;
	/** Class on the wrapper around both halves. */
	className?: string | undefined;
	/** Class on the main button. */
	mainButtonClassName?: string | undefined;
	/** Class on the chevron button that opens the menu. */
	menuButtonClassName?: string | undefined;
} & ButtonStyle;
