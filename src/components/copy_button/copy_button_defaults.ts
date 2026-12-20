import { type ButtonStyle } from '#components/shared/button_style';
import { type ControlSize } from '#components/shared/sizes';

/**
 * The props of `CopyButton` that `UIProvider` can set for every copy button
 * below it. They style the default icon button; a render-prop child ignores
 * them.
 */
export type CopyButtonDefaults = {
	/** Size of the default icon button. */
	size?: ControlSize | undefined;
	/** Class on the default icon button. */
	className?: string | undefined;
} & ButtonStyle;
