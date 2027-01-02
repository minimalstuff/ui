import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { useIsBelowMinWidth } from '#components/sidebar/use_is_below_min_width';

/** The breakpoints of the stylesheet, which hides the column below them. */
const BREAKPOINT_QUERIES: Record<SidebarOverlayBelow, string | null> = {
	md: '(min-width: 48rem)',
	lg: '(min-width: 64rem)',
	xl: '(min-width: 80rem)',
	never: null,
};

/** `true` while the viewport is narrower than the breakpoint. `false` on the server. */
export function useIsOverlay(overlayBelow: SidebarOverlayBelow): boolean {
	return useIsBelowMinWidth(BREAKPOINT_QUERIES[overlayBelow]);
}
