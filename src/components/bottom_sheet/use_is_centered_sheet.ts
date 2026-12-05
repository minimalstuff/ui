import { useCallback, useSyncExternalStore } from 'react';

import { type BottomSheetWideLayout } from '#components/bottom_sheet/bottom_sheet_wide_layout';

/** The `sm` breakpoint of the stylesheet. */
const SM_VIEWPORT_QUERY = '(min-width: 40rem)';

function getViewportQuery(): MediaQueryList | undefined {
	if (typeof window.matchMedia !== 'function') return undefined;
	return window.matchMedia(SM_VIEWPORT_QUERY);
}

function isNeverCentered(): boolean {
	return false;
}

/** @internal whether the sheet currently renders as a centered window, following the viewport while it is open. */
export function useIsCenteredSheet(wideLayout: BottomSheetWideLayout): boolean {
	const canCenter = wideLayout === 'center';
	const subscribe = useCallback(
		(onChange: () => void) => {
			const query = canCenter ? getViewportQuery() : undefined;
			query?.addEventListener('change', onChange);
			return () => query?.removeEventListener('change', onChange);
		},
		[canCenter]
	);
	const getIsCentered = () =>
		canCenter && (getViewportQuery()?.matches ?? false);

	return useSyncExternalStore(subscribe, getIsCentered, isNeverCentered);
}
