import { useEffect, useState } from 'react';

import { DRAWER_EXIT_DURATION_MS } from '#components/shared/animation';

/**
 * Whether the panel should stay mounted: while open, and for the exit
 * duration after `isOpen` turns `false` so it can slide out. Reopening during
 * that window cancels the unmount.
 */
export function useSidePanelMounted(isOpen: boolean): boolean {
	const [hasExited, setHasExited] = useState(!isOpen);

	if (isOpen && hasExited) setHasExited(false);

	useEffect(() => {
		if (isOpen || hasExited) return;
		const timerId = setTimeout(
			() => setHasExited(true),
			DRAWER_EXIT_DURATION_MS
		);
		return () => clearTimeout(timerId);
	}, [isOpen, hasExited]);

	return isOpen || !hasExited;
}
