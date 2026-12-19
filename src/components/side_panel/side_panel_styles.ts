export type SidePanelSide = 'right' | 'left';

export type SidePanelSize = 'sm' | 'md' | 'lg';

/** The viewport width below which the panel overlays the page instead of sitting in its flow: `lg` is 1024px, `xl` 1280px, `never` keeps it in the flow at every width. */
export type SidePanelOverlayBelow = 'lg' | 'xl' | 'never';

/** Same default widths as `Drawer`, each readable from its own hook. */
export const SIZE_CLASSES: Record<SidePanelSize, string> = {
	sm: 'ms-side-panel-width-sm ms-max-w-full',
	md: 'ms-side-panel-width-md ms-max-w-full',
	lg: 'ms-side-panel-width-lg ms-max-w-full',
};

/** Holds the content at the panel width while the column grows or shrinks, so it is clipped instead of rewrapped. Capped by the viewport, never by the panel, whose width is the one moving. */
export const PINNED_CONTENT_CLASSES: Record<SidePanelSize, string> = {
	sm: 'ms-side-panel-width-sm ms-max-w-[100vw]',
	md: 'ms-side-panel-width-md ms-max-w-[100vw]',
	lg: 'ms-side-panel-width-lg ms-max-w-[100vw]',
};

/** Takes from the pinned width what the panel's border and safe-area padding take from its own, so the content is as wide while it moves as once it has settled. */
export const PINNED_INSET_CLASSES: Record<SidePanelSide, string> = {
	right: 'ms-side-panel-pinned-inset-right',
	left: 'ms-side-panel-pinned-inset-left',
};

/** The content stays against the edge facing the page, so it moves with that edge. */
export const CONTENT_ANCHOR_CLASSES: Record<SidePanelSide, string> = {
	right: 'ms-self-start',
	left: 'ms-self-end',
};

const IN_FLOW_LAYOUT = 'ms-sticky ms-top-0 ms-h-dvh ms-flex-none';

export const LAYOUT_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-layout-lg',
	xl: 'ms-side-panel-layout-xl',
	never: IN_FLOW_LAYOUT,
};

/** Keeps the half of a resize handle that hangs over the page above its positioned content. */
export const RAISED_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-raised-lg',
	xl: 'ms-side-panel-raised-xl',
	never: 'ms-side-panel-raised-never',
};

export const EDGE_CLASSES: Record<
	SidePanelOverlayBelow,
	Record<SidePanelSide, string>
> = {
	lg: {
		right: 'ms-side-panel-edge-right-lg',
		left: 'ms-side-panel-edge-left-lg',
	},
	xl: {
		right: 'ms-side-panel-edge-right-xl',
		left: 'ms-side-panel-edge-left-xl',
	},
	never: { right: '', left: '' },
};

/** Applied while the panel is closed or has not entered yet: it waits off the edge of the viewport, below the breakpoint only. */
export const OFFSCREEN_CLASSES: Record<
	SidePanelOverlayBelow,
	Record<SidePanelSide, string>
> = {
	lg: {
		right: 'ms-side-panel-offscreen-right-lg',
		left: 'ms-side-panel-offscreen-left-lg',
	},
	xl: {
		right: 'ms-side-panel-offscreen-right-xl',
		left: 'ms-side-panel-offscreen-left-xl',
	},
	never: { right: '', left: '' },
};

/** Applied while the panel is closed or opening: from the breakpoint up, its column has no width. Never under reduced motion. */
export const COLLAPSED_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-collapsed-lg',
	xl: 'ms-side-panel-collapsed-xl',
	never: 'ms-side-panel-collapsed-never',
};

/** The property that moves depends on the mode: the column width in the page flow, the translation over it. */
export const TRANSITION_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-transition-lg',
	xl: 'ms-side-panel-transition-xl',
	never: 'ms-side-panel-transition-never',
};

/** With reduced motion the closed panel is hidden while it waits for its exit to end. */
export const CLOSED_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-closed-lg',
	xl: 'ms-side-panel-closed-xl',
	never: 'ms-side-panel-closed-never',
};

/**
 * The border sits on the edge facing the page, and a side panel already draws
 * one: it keeps the border width and the plain border colour as its own
 * fallbacks, where the other dialogs fall back to no border and the overlay
 * border colour.
 */
export const PAGE_FACING_BORDER_CLASSES: Record<SidePanelSide, string> = {
	right: 'ms-dialog-border-left-panel',
	left: 'ms-dialog-border-right-panel',
};

export const PANEL_BORDER_COLOR = 'ms-dialog-border-color-panel';
