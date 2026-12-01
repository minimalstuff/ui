import { useCallback, useLayoutEffect, useRef, useState } from 'react';

type ExitMount = {
	isMounted: boolean;
	/** Unmounts the content and calls `onExited`: the content calls it once its exit has ended. Ignored when a reopen is already requested. */
	completeExit: () => void;
};

/**
 * Whether content with an exit animation stays mounted: while `isOpen`, and
 * after it turns `false` until the content reports its exit through
 * `completeExit` (see `useWatchExit`). Reopening during the exit keeps it
 * mounted; `onExited` is not called then, nor on an initial closed render.
 */
export function useExitMount(
	isOpen: boolean,
	onExited?: () => void
): ExitMount {
	const [hasExited, setHasExited] = useState(!isOpen);
	const onExitedRef = useRef(onExited);
	const isOpenRef = useRef(isOpen);

	useLayoutEffect(() => {
		onExitedRef.current = onExited;
		isOpenRef.current = isOpen;
	});

	if (isOpen && hasExited) setHasExited(false);

	const completeExit = useCallback(() => {
		if (isOpenRef.current) return;
		setHasExited(true);
		onExitedRef.current?.();
	}, []);

	return { isMounted: isOpen || !hasExited, completeExit };
}
