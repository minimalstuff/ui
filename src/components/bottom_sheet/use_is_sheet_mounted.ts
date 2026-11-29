import { useEffect, useEffectEvent, useState } from 'react';

import { BOTTOM_SHEET_EXIT_DURATION_MS } from '#components/shared/animation';

/**
 * @internal whether the sheet should stay mounted: while open, and for the
 * exit duration after `isOpen` turns `false` so the panel can slide out.
 * Reopening during that window cancels the unmount.
 */
export function useIsSheetMounted(
	isOpen: boolean,
	onExited?: () => void
): boolean {
	const [hasExited, setHasExited] = useState(!isOpen);
	const notifyExited = useEffectEvent(() => onExited?.());

	if (isOpen && hasExited) setHasExited(false);

	useEffect(() => {
		if (isOpen || hasExited) return;
		const timerId = setTimeout(() => {
			setHasExited(true);
			notifyExited();
		}, BOTTOM_SHEET_EXIT_DURATION_MS);
		return () => clearTimeout(timerId);
	}, [isOpen, hasExited]);

	return isOpen || !hasExited;
}
