import { type ButtonStyle } from '#components/shared/button_style';
import { type ControlSize } from '#components/shared/sizes';

/**
 * The props of `Button` that `UIProvider` can set for every button below it:
 * its look and its layout. Content, state, handlers, ARIA and identity are
 * never defaults. Every instance prop wins over these; `className` is added
 * to the instance one. `unstyled: true` excludes the other style props, and
 * `unstyled={false}` on an instance cancels a provider's `unstyled`.
 */
export type ButtonDefaults = {
	/** Height, padding, text and icon size. `md` when absent. */
	size?: ControlSize | undefined;
	/** Classes added after the library's own, on the `<button>`. */
	className?: string | undefined;
	/** Takes the full width of the container. */
	fullWidth?: boolean | undefined;
} & ButtonStyle;
