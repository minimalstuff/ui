import { type ReactNode, type RefObject } from 'react';

import { BottomSheetDialog } from '#components/bottom_sheet/bottom_sheet_dialog';
import { type BottomSheetHeight } from '#components/bottom_sheet/bottom_sheet_styles';
import { useIsSheetMounted } from '#components/bottom_sheet/use_is_sheet_mounted';
import { type Radius } from '#components/shared/radius';

export type { BottomSheetHeight } from '#components/bottom_sheet/bottom_sheet_styles';

export interface BottomSheetProps {
	isOpen: boolean;
	onClose: () => void;
	/** Names the dialog. */
	title: ReactNode;
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	/**
	 * `auto` fits the content, up to `var(--ms-sheet-height, 85svh)`; `fixed` is exactly that height. Set `--ms-sheet-height` per sheet, e.g. `panelClassName="[--ms-sheet-height:76svh]"`. The body scrolls inside.
	 */
	height?: BottomSheetHeight;
	/** Adds a header button that toggles full screen (the full dynamic viewport height, no top radius, no handle). The state is internal and starts collapsed on every open. Escape, the close button and the backdrop close the sheet even when expanded; a drag past the threshold only collapses it. Dragging the sheet up expands it too: from the handle (mouse, pen) and, by touch, from the header only, so an upward move in the body stays a scroll. The panel grows with the finger and expands past a quarter of the room left or on an upward flick; otherwise it springs back. A sheet that is not `dismissible` has no handle, so the drag-up is by touch from the header only. The height change animates with `transition-property: height` and `interpolate-size: allow-keywords`, so it also animates from an `auto` height in browsers that support it, and jumps in the others. */
	expandable?: boolean;
	/** Called with the new state when the full-screen button is used, when a drag collapses the sheet, and with `false` when an expanded sheet closes. */
	onExpandedChange?: (isExpanded: boolean) => void;
	/** Applied to the top corners only. `full` caps at the panel scale. */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-bottom-sheet` and `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. Put your own transitions behind `motion-reduce:` variants, since `unstyled` drops the library's reduced-motion handling along with its animations. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Strips the library's visual styling (background, shadow, radius, slide transition, backdrop tint, handle colour, header and body typography and padding), keeping layout, `height`, drag, scrolling and behaviour. `radius` is ignored. The header buttons keep a 24px minimum target size. */
	unstyled?: boolean;
	/** `false` hides the close button and the handle, and blocks Escape, backdrop and drag dismissal. */
	dismissible?: boolean;
	closeLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the sheet reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * A modal sheet attached to the bottom edge at every viewport width, with the
 * same focus handling, stacking and footer slot as `Modal`. Drag the handle
 * (mouse, pen) or the header and body (touch, when the body is scrolled to the
 * top) down to close it. While open it sits above the virtual keyboard, and
 * bottom toasts move to the top.
 */
export function BottomSheet({
	isOpen,
	onClose,
	height = 'auto',
	radius = 'xl',
	dismissible = true,
	expandable = false,
	onExited,
	...dialogProps
}: Readonly<BottomSheetProps>) {
	const isMounted = useIsSheetMounted(isOpen, onExited);

	if (!isMounted) return null;

	return (
		<BottomSheetDialog
			{...dialogProps}
			isEnded={!isOpen}
			onDismiss={onClose}
			height={height}
			radius={radius}
			dismissible={dismissible}
			expandable={expandable}
		/>
	);
}
