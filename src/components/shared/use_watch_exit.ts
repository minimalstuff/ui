import { useEffect, useEffectEvent } from 'react';

import { watchExit } from '#components/shared/watch_exit';

type UseWatchExitParams = {
	isExiting: boolean;
	getElements: () => readonly (HTMLElement | null)[];
	onExited: () => void;
};

/**
 * While `isExiting` is `true`, waits for the exit transition or animation of
 * the elements to end (see `watchExit`) and then calls `onExited`. Turning
 * `isExiting` back to `false` (a reopen) or unmounting cancels the wait.
 */
export function useWatchExit({
	isExiting,
	getElements,
	onExited,
}: Readonly<UseWatchExitParams>): void {
	const listElements = useEffectEvent(getElements);
	const notifyExited = useEffectEvent(onExited);

	useEffect(() => {
		if (!isExiting) return;
		return watchExit(listElements(), notifyExited);
	}, [isExiting]);
}
