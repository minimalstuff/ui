import { type ReactNode, type RefObject } from 'react';

import { type BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet_defaults';
import { BottomSheetDialog } from '#components/bottom_sheet/bottom_sheet_dialog';
import { useExitMount } from '#components/shared/use_exit_mount';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { BottomSheetHeight } from '#components/bottom_sheet/bottom_sheet_styles';
export type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet_defaults';

export interface BottomSheetProps extends BottomSheetDefaults {
	isOpen: boolean;
	onClose: () => void;
	/** Names the dialog. */
	title: ReactNode;
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	/** Adds a header button that toggles full screen (the full dynamic viewport height, no top radius, no handle). The state is internal and starts collapsed on every open. Escape, the close button and the backdrop close the sheet even when expanded; a drag past the threshold only collapses it. Dragging the sheet up expands it too: from the handle (mouse, pen) and, by touch, from the header only, so an upward move in the body stays a scroll. The panel grows with the finger and expands past a quarter of the room left or on an upward flick; otherwise it springs back. A sheet that is not `dismissible` has no handle, so the drag-up is by touch from the header only. The height change animates with `transition-property: height` and `interpolate-size: allow-keywords`, so it also animates from an `auto` height in browsers that support it, and jumps in the others. */
	expandable?: boolean;
	/** Called with the new state when the full-screen button is used, when a drag collapses the sheet, and with `false` when an expanded sheet closes. */
	onExpandedChange?: (isExpanded: boolean) => void;
	/** `false` hides the close button and the handle, and blocks Escape, backdrop and drag dismissal. */
	dismissible?: boolean;
	closeLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the sheet reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * A modal sheet attached to the bottom edge at every viewport width, with the
 * same focus handling, stacking and footer slot as `Modal`. Drag the handle
 * (mouse, pen) or the header and body (touch, when the body is scrolled to the
 * top) down to close it. While open it sits above the virtual keyboard, and
 * bottom toasts move to the top.
 */
export function BottomSheet(bottomSheetProps: Readonly<BottomSheetProps>) {
	const {
		isOpen,
		onClose,
		height = 'auto',
		radius,
		dismissible = true,
		expandable = false,
		onExited,
		...dialogProps
	} = useComponentDefaults('BottomSheet', bottomSheetProps);
	const { isMounted, completeExit } = useExitMount(isOpen, onExited);

	if (!isMounted) return null;

	return (
		<BottomSheetDialog
			{...dialogProps}
			isEnded={!isOpen}
			onExitComplete={completeExit}
			onDismiss={onClose}
			height={height}
			radius={radius}
			dismissible={dismissible}
			expandable={expandable}
		/>
	);
}
