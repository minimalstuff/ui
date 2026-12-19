import { type RefObject, useState } from 'react';

import { useWatchExit } from '#components/shared/use_watch_exit';

type UseSidePanelSettledParams = {
	isOpen: boolean;
	hasEntered: boolean;
	panelRef: RefObject<HTMLElement | null>;
};

/**
 * `true` once the open panel has finished moving: its content then follows the
 * width of the panel again. `false` while it opens, and from the moment it
 * closes.
 */
export function useSidePanelSettled({
	isOpen,
	hasEntered,
	panelRef,
}: Readonly<UseSidePanelSettledParams>): boolean {
	const [isSettled, setIsSettled] = useState(false);

	if (!isOpen && isSettled) setIsSettled(false);

	useWatchExit({
		isExiting: isOpen && hasEntered && !isSettled,
		getElements: () => [panelRef.current],
		onExited: () => setIsSettled(true),
	});

	return isOpen && isSettled;
}
