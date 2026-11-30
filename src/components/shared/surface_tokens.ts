export const CONTROL_BORDER = 'ms-border-border-strong';
export const CONTROL_BG = 'ms-bg-surface';
export const SURFACE_BORDER = 'ms-border-border';
export const OVERLAY_BORDER = 'ms-border-border-overlay';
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
