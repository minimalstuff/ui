import { type Radius } from '#components/shared/radius';

export type BottomSheetHeight = 'auto' | 'fixed';

export const HEIGHT_CLASSES: Record<BottomSheetHeight, string> = {
	auto: 'ms-bottom-sheet-height-auto',
	fixed: 'ms-bottom-sheet-height-fixed',
};

/**
 * Full dynamic viewport height with the top safe area as padding. Layout, so
 * `unstyled` keeps it.
 */
export const EXPANDED_CLASSES = 'ms-bottom-sheet-expanded';

/**
 * Position, safe areas and the drag translate. The panel sits `--ms-keyboard-inset`
 * above the bottom edge and has no `translate` at rest: the offset applies only
 * while `data-dragging` is set, because a `translate` on the open panel would
 * make it the containing block of `position: fixed` descendants (Menus portalled
 * into the dialog would be mispositioned). An upward drag that expands the sheet
 * grows the height instead (`data-dragging="grow"`, `--ms-sheet-drag-height`).
 */
export const PANEL_LAYOUT_CLASSES =
	'ms-fixed ms-inset-x-0 ms-bottom-[var(--ms-keyboard-inset,0px)] ms-flex ms-flex-col ms-overflow-hidden ms-pl-[env(safe-area-inset-left)] ms-pr-[env(safe-area-inset-right)] ms-pb-[max(0px,calc(env(safe-area-inset-bottom)_-_var(--ms-keyboard-inset,0px)))] focus:ms-outline-none data-[dragging]:ms-translate-y-[var(--ms-sheet-drag-offset,0px)] data-[dragging]:ms-transition-none data-[dragging=grow]:ms-h-[var(--ms-sheet-drag-height)] data-[dragging=grow]:ms-max-h-none';

/** Reduced motion keeps the panel in place so it only fades with its wrapper. */
export const OFFSCREEN_CLASSES = 'ms-bottom-sheet-offscreen';

export const TRANSITION_CLASSES = 'ms-bottom-sheet-transition';

/** Only the top corners are rounded; the panel sits flush with the bottom edge. `family` is the radius of an absent `radius` prop. */
export const TOP_RADIUS_CLASSES: Record<Radius | 'family', string> = {
	none: 'ms-rounded-t-none',
	sm: 'ms-rounded-t-sm',
	md: 'ms-rounded-t-md',
	lg: 'ms-rounded-t-lg',
	xl: 'ms-rounded-t-xl',
	full: 'ms-rounded-t-lg',
	family: 'ms-rounded-t-dialog',
};

/** The window of `wideLayout="center"` from `sm` up: as wide as a `md` `Modal`, in the middle of the viewport left above the virtual keyboard. */
export const CENTERED_LAYOUT_CLASSES =
	'ms-fixed ms-inset-x-0 ms-top-0 ms-bottom-[var(--ms-keyboard-inset,0px)] ms-m-auto ms-flex ms-flex-col ms-overflow-hidden ms-modal-width ms-modal-max-width-md focus:ms-outline-none';

/** The centered window keeps the height of its content under `auto`, instead of stretching between the viewport edges. */
export const CENTERED_HEIGHT_CLASSES: Record<BottomSheetHeight, string> = {
	auto: 'ms-h-fit ms-bottom-sheet-height-auto',
	fixed: 'ms-bottom-sheet-height-fixed',
};

export const CENTERED_TRANSITION_CLASSES =
	'ms-transition-all ms-duration-normal ms-ease-out';

/** The entry and exit of a `Modal`; reduced motion only fades. */
export const CENTERED_CLOSED_CLASSES = 'ms-modal-panel-closed';
