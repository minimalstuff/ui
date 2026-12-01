export const CONTROL_BORDER = 'ms-border-border-strong';
export const CONTROL_BG = 'ms-bg-surface';
export const SURFACE_BORDER = 'ms-border-border';
/** The background and border colour of a floating surface (menu, popover, list, toast): `--ms-floating-bg` and `--ms-floating-border-color`. */
export const FLOATING_BG = 'ms-floating-bg';
export const FLOATING_BORDER = 'ms-floating-border';
export const OVERLAY_BG = 'ms-bg-surface-overlay';
export const SELECTED_FILL = 'ms-bg-selected';
const THIN_SCROLLBAR_COLORS =
	'ms-[scrollbar-color:var(--ms-color-scrollbar)_transparent] hover:ms-[scrollbar-color:var(--ms-color-scrollbar-hover)_transparent]';
export const THIN_SCROLLBAR = `ms-[scrollbar-width:thin] ${THIN_SCROLLBAR_COLORS}`;
/**
 * Styles every scroll container inside the element, including ones the
 * consumer provides, because `scrollbar-color` is inherited while
 * `scrollbar-width` is not.
 */
export const THIN_SCROLLBAR_SCOPE = `[&,&_*]:ms-[scrollbar-width:thin] ${THIN_SCROLLBAR_COLORS}`;
