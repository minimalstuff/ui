import { type Radius } from '#components/shared/radius';
import { type ToasterPosition } from '#components/toast/toaster_position';

/** The props of `Toaster` that `UIProvider` can set for the toaster of the app. */
export type ToasterDefaults = {
	/** Where the stack sits from the `sm` breakpoint up; on phones it spans the full width at the top or the bottom. Defaults to `'bottom-right'`. */
	position?: ToasterPosition;
	/** Corner radius of every toast that sets none. `full` caps at `lg`. Absent, it reads the `panel` family (`--ms-radius-panel`). */
	radius?: Radius;
	/** Strips the library's styling (surface, border, shadow, radius, tone colours, animation, timer bar) from every toast that sets none, keeping layout, behaviour and the 24px minimum size of the close button. */
	unstyled?: boolean;
	/** Class on the element that positions the stack. */
	className?: string;
	/** Class on every toast. */
	toastClassName?: string;
};
