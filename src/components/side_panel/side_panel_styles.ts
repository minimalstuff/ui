export type SidePanelSide = 'right' | 'left';

export type SidePanelSize = 'sm' | 'md' | 'lg';

/** The viewport width below which the panel overlays the page instead of sitting in its flow: `lg` is 1024px, `xl` 1280px, `never` keeps it in the flow at every width. */
export type SidePanelOverlayBelow = 'lg' | 'xl' | 'never';

/** Same widths as `Drawer`. */
export const SIZE_CLASSES: Record<SidePanelSize, string> = {
	sm: 'ms-w-[22.5rem] ms-max-w-full',
	md: 'ms-w-[26.25rem] ms-max-w-full',
	lg: 'ms-w-[32.5rem] ms-max-w-full',
};

const IN_FLOW_LAYOUT = 'ms-sticky ms-top-0 ms-h-dvh ms-flex-none';

export const LAYOUT_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-layout-lg',
	xl: 'ms-side-panel-layout-xl',
	never: IN_FLOW_LAYOUT,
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

/** The closed panel leaves the layout at once from the breakpoint up; below it, with reduced motion, it is hidden while it waits for its exit to end. */
export const CLOSED_CLASSES: Record<SidePanelOverlayBelow, string> = {
	lg: 'ms-side-panel-closed-lg',
	xl: 'ms-side-panel-closed-xl',
	never: 'data-[state=closed]:ms-hidden',
};

/** The border sits on the edge facing the page. */
export const PAGE_FACING_BORDER_CLASSES: Record<SidePanelSide, string> = {
	right: 'ms-border-l',
	left: 'ms-border-r',
};
