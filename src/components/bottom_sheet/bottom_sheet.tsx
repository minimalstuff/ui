import { type ReactNode, type RefObject } from 'react';

import { type BottomSheetCloseReason } from '#components/bottom_sheet/bottom_sheet_close_reason';
import { type BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet_defaults';
import { BottomSheetDialog } from '#components/bottom_sheet/bottom_sheet_dialog';
import { useExitMount } from '#components/shared/use_exit_mount';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { BottomSheetWideLayout } from '#components/bottom_sheet/bottom_sheet_wide_layout';
export type { BottomSheetCloseReason } from '#components/bottom_sheet/bottom_sheet_close_reason';
export type { BottomSheetHeight } from '#components/bottom_sheet/bottom_sheet_styles';
export type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet_defaults';

interface BottomSheetBaseProps extends BottomSheetDefaults {
	/** Whether the sheet is open. Closing keeps it mounted until the exit has finished. */
	isOpen: boolean;
	/** Called when the user closes the sheet, with how they did it; never when `isOpen` turns `false`. A drag that only collapses an expanded sheet is not a close. A dismiss guard (`useDismissGuard`) that refuses keeps it from being called. */
	onClose: (reason: BottomSheetCloseReason) => void;
	/** Body of the sheet, which scrolls under the header and above the footer. */
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	/** Called with the new state when the full-screen button is used, when a drag collapses the sheet, and with `false` when an expanded sheet closes. */
	onExpandedChange?: (isExpanded: boolean) => void;
	/** `false` hides the close button and the handle, and blocks Escape, backdrop and drag dismissal. */
	dismissible?: boolean;
	/** Accessible name of the close button, and of the handle without a `handleLabel` when the sheet has no `title` (and so no close button). */
	closeLabel?: string;
	/** Accessible name of the handle, a button for screen readers that closes the sheet on a tap. Without it, a sheet with a `title` hides the handle from screen readers, since the close button in the header already does the same; touch and drag keep working. A sheet without a `title` keeps the handle as a button named by `closeLabel`. Say what closing does when it is not a plain close ("Apply and close"). Keyboard users do not reach the handle: whatever it does beyond closing must also happen on `escape`, or be offered by a focusable control in the content. */
	handleLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the sheet reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

type BottomSheetAccessibleName =
	| {
			/** Names the dialog, in a header row with the close button. */
			title: NonNullable<ReactNode>;
			'aria-label'?: undefined;
			/** Adds a header button that toggles full screen (the full dynamic viewport height, no top radius, no handle). The state is internal and starts collapsed on every open. Escape, the close button and the backdrop close the sheet even when expanded; a drag past the threshold only collapses it. Dragging the sheet up expands it too: from the handle (mouse, pen) and, by touch, from the header only, so an upward move in the body stays a scroll. The panel grows with the finger and expands past a quarter of the room left or on an upward flick; otherwise it springs back. A sheet that is not `dismissible` has no handle, so the drag-up is by touch from the header only. The height change animates with `transition-property: height` and `interpolate-size: allow-keywords`, so it also animates from an `auto` height in browsers that support it, and jumps in the others. */
			expandable?: boolean;
	  }
	| {
			title?: undefined;
			/** Names a sheet without a `title`. It then has no header row (no heading, close button or full-screen button): the content can draw its own, and the handle is the way to close by touch with a screen reader (in the centered layout of `wideLayout`, a button only screen readers see takes its place and reports `handle` too). */
			'aria-label': string;
			/** The full-screen button lives in the header, so it needs a `title`. */
			expandable?: false;
	  };

export type BottomSheetProps = BottomSheetBaseProps & BottomSheetAccessibleName;

/**
 * A modal sheet attached to the bottom edge at every viewport width (unless
 * `wideLayout` centers it from `sm` up), with the same focus handling, stacking
 * and footer slot as `Modal`. Drag the handle
 * or the header and body (touch, when the body is scrolled to the top) down to
 * close it, or tap the handle. While open it sits above the virtual keyboard, and
 * bottom toasts move to the top.
 *
 * There is no padding prop: the body margins are the `--ms-dialog-padding-x`,
 * `--ms-dialog-padding-top` and `--ms-dialog-padding-bottom` hooks. For a body
 * that touches the edges (a list, a map), set them to `0` on the panel:
 *
 * @example
 * <BottomSheet
 *   isOpen={isOpen}
 *   onClose={close}
 *   title="Results"
 *   panelClassName="[--ms-dialog-padding-x:0] [--ms-dialog-padding-top:0] [--ms-dialog-padding-bottom:0]"
 * >
 *   <ResultList />
 * </BottomSheet>
 */
export function BottomSheet(bottomSheetProps: Readonly<BottomSheetProps>) {
	const {
		isOpen,
		onClose,
		height = 'auto',
		wideLayout = 'sheet',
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
			wideLayout={wideLayout}
			radius={radius}
			dismissible={dismissible}
			expandable={expandable}
		/>
	);
}
