import { type ButtonStyle } from '#components/shared/button_style';
import { type ControlSize } from '#components/shared/sizes';

/**
 * The props of `IconButton` that `UIProvider` can set for every icon button
 * below it. It never reaches the icon buttons the library renders inside
 * another component (the close button of a `Modal`...): those follow the
 * defaults of that component.
 */
export type IconButtonDefaults = {
	size?: ControlSize | undefined;
	className?: string | undefined;
} & ButtonStyle;
