/**
 * What the five dialogs (Modal, ConfirmModal, Drawer, BottomSheet, SidePanel)
 * share. Each class reads a `--ms-dialog-*` hook and falls back to what the
 * dialogs render without it (`theme/hook_rules.ts`).
 */
export const DIALOG_BG = 'ms-dialog-bg';

export const DIALOG_BORDER_COLOR = 'ms-dialog-border-color';

export const DIALOG_BORDER_WIDTH = 'ms-dialog-border';

export const DIALOG_BORDER_TOP_WIDTH = 'ms-dialog-border-top';

export const DIALOG_BORDER_LEFT_WIDTH = 'ms-dialog-border-left';

export const DIALOG_BORDER_RIGHT_WIDTH = 'ms-dialog-border-right';

/** The title row: its horizontal and top padding. The bottom padding is not a hook. */
export const DIALOG_HEADER_PADDING = 'ms-dialog-header ms-pb-4';

/** The scrolling body: padding, text size, line height and colour. A word longer than a line wraps. */
export const DIALOG_CONTENT =
	'ms-dialog-content ms-text-sm ms-leading-relaxed ms-break-words';

/** The body of a Modal without a title starts 6 steps down, where a title row would have given 5. */
export const DIALOG_CONTENT_TOP_PADDING = 'ms-dialog-content-untitled';

/** The pinned footer: padding and the line above it. */
export const DIALOG_FOOTER = 'ms-dialog-footer ms-border-t';
