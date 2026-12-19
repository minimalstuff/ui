import { type RefObject, useEffect, useEffectEvent, useState } from 'react';

import { watchExit } from '#components/shared/watch_exit';

/** `true` while the column widens or narrows, so only those moves are animated, not a resize. */
export function useSidebarMotion(
	isCollapsed: boolean,
	columnRef: RefObject<HTMLElement | null>
): boolean {
	const [motion, setMotion] = useState({ isCollapsed, isMoving: false });

	if (motion.isCollapsed !== isCollapsed) {
		setMotion({ isCollapsed, isMoving: true });
	}

	const settle = useEffectEvent(() =>
		setMotion({ isCollapsed, isMoving: false })
	);

	// Keyed on `motion`, not on `isMoving`: a move reversed midway restarts the wait.
	useEffect(() => {
		if (!motion.isMoving) return;
		return watchExit([columnRef.current], settle);
	}, [motion, columnRef]);

	return motion.isMoving;
}
