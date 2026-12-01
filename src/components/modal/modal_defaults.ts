import {
	type ModalHeight,
	type ModalPhoneLayout,
} from '#components/modal/modal_layout';
import { type ModalSize } from '#components/modal/modal_size';
import { type Radius } from '#components/shared/radius';

/** The props of `Modal` that `UIProvider` can set for every modal, `Modal.call` included. */
export type ModalDefaults = {
	/** Width of the dialog: `sm`, `md`, `lg` and `xl` read `--ms-modal-max-width-<size>` and `--ms-modal-width` (set `--ms-modal-width: fit-content` on the panel, through `panelClassName`, to size one dialog to its content); `full` fills the viewport minus the safe areas, on phones too (a `phoneLayout` of `sheet` has no effect with it), ignoring those hooks and `--ms-modal-max-height`; its corners are square unless `radius` is set, and an open one moves the toasts to the top like a bottom sheet does, since its footer sits on the bottom edge. An on-screen keyboard can still cover a pinned footer on iOS, as with the other sizes. */
	size?: ModalSize;
	/** `fixed` gives the dialog a stable height so it does not jump when content changes; the content area stops scrolling and a child with `flex-1 min-h-0 overflow-y-auto` scrolls on its own. */
	height?: ModalHeight;
	/** `sheet` turns the dialog into a bottom sheet below the `sm` breakpoint (full width, flush with the bottom edge, only the top corners rounded, at most 85svh tall, bottom padding clearing the safe area, sliding up on open and down on close; plain fade under reduced motion). From `sm` up it renders as `center`. With `height="fixed"` the sheet is 85svh tall on phones. `unstyled` keeps the sheet position, size and slide but drops the radius. */
	phoneLayout?: ModalPhoneLayout;
	/** Corner radius. Absent, it reads the `dialog` family (`--ms-radius-dialog`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Class on the content area, between the header and the footer. */
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Class on the title row, which holds the title and the close button. */
	headerClassName?: string;
	/** Class on the pinned footer element. */
	footerClassName?: string;
	/** Class on the close button. */
	closeButtonClassName?: string;
	/** Strips the library's visual styling (background, border, shadow, radius, backdrop tint, header and content typography and padding), keeping layout, sizing, scrolling, behaviour and the open and close animation, reduced-motion handling included (the fade of the backdrop, the scale or slide of the panel). `radius` is ignored. The close button keeps a 24px minimum target size. */
	unstyled?: boolean;
};
