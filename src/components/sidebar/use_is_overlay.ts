import { useCallback, useSyncExternalStore } from 'react';

import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';

/** The breakpoints of the stylesheet, which hides the column below them. */
const BREAKPOINT_QUERIES: Record<SidebarOverlayBelow, string | null> = {
	md: '(min-width: 48rem)',
	lg: '(min-width: 64rem)',
	xl: '(min-width: 80rem)',
	never: null,
};

function getQuery(
	overlayBelow: SidebarOverlayBelow
): MediaQueryList | undefined {
	const query = BREAKPOINT_QUERIES[overlayBelow];
	if (!query || typeof window.matchMedia !== 'function') return undefined;
	return window.matchMedia(query);
}

function getServerIsOverlay(): boolean {
	return false;
}

/** `true` while the viewport is narrower than the breakpoint. `false` on the server. */
export function useIsOverlay(overlayBelow: SidebarOverlayBelow): boolean {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const query = getQuery(overlayBelow);
			query?.addEventListener('change', onChange);
			return () => query?.removeEventListener('change', onChange);
		},
		[overlayBelow]
	);
	const getIsOverlay = () => getQuery(overlayBelow)?.matches === false;

	return useSyncExternalStore(subscribe, getIsOverlay, getServerIsOverlay);
}
