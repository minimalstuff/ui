import { type RefObject, useState } from 'react';

import { useWatchExit } from '#components/shared/use_watch_exit';

/** `true` while the column widens or narrows, so only those moves are animated, not a resize. */
export function useSidebarMotion(
	isCollapsed: boolean,
	columnRef: RefObject<HTMLElement | null>
): boolean {
	const [motion, setMotion] = useState({ isCollapsed, isMoving: false });

	if (motion.isCollapsed !== isCollapsed) {
		setMotion({ isCollapsed, isMoving: true });
	}

	useWatchExit({
		isExiting: motion.isMoving,
		getElements: () => [columnRef.current],
		onExited: () => setMotion({ isCollapsed, isMoving: false }),
	});

	return motion.isMoving;
}
