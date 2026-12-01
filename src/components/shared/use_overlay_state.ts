import { useCallback, useEffect, useRef, useState } from 'react';

import { useWatchExit } from '#components/shared/use_watch_exit';

/**
 * Mount/visible state machine shared by every floating-ui overlay (`Menu`,
 * `ContextMenu`, `Tooltip`). `open` takes floating-ui's `isPositioned` as a
 * call-time argument rather than a hook dependency, since the caller must
 * call `useFloating({ open: isMounted })` *after* this hook to get
 * `isMounted` in the first place: threading `isPositioned` back in as a
 * constructor argument would be circular.
 *
 * Closing hides the overlay at once and unmounts it when its own exit
 * transition ends (`isClosing` is `true` meanwhile: the overlay is inert and
 * no longer counts as expanded): attach `panelRef` to the element that fades (see
 * `useWatchExit`); without it, or without a transition, it unmounts at once.
 *
 * Re-showing before the unmount must re-apply `isVisible` directly (via the
 * `isPositioned` check in `open`), since `isMounted` won't change value in
 * that case and `useEnterOnPositioned` alone won't re-fire.
 */
export function useOverlayState() {
	const [isMounted, setIsMounted] = useState(false);
	const [isVisible, setIsVisible] = useState(false);
	const [isClosing, setIsClosing] = useState(false);
	const panelRef = useRef<HTMLDivElement>(null);

	useWatchExit({
		isExiting: isClosing,
		getElements: () => [panelRef.current],
		onExited: () => {
			setIsClosing(false);
			setIsMounted(false);
		},
	});

	const open = useCallback((isPositioned: boolean) => {
		setIsClosing(false);
		setIsMounted(true);
		if (isPositioned) setIsVisible(true);
	}, []);

	const close = useCallback(() => {
		setIsVisible(false);
		setIsClosing(true);
	}, []);

	return {
		isMounted,
		isVisible,
		isClosing,
		setIsVisible,
		open,
		close,
		panelRef,
	};
}

/**
 * Starts the enter transition only once floating-ui has computed a real
 * position: animating before that would use a stale (0, 0) position or
 * skip the transition's "closed" frame entirely.
 */
export function useEnterOnPositioned(
	isMounted: boolean,
	isPositioned: boolean,
	setIsVisible: (visible: boolean) => void
) {
	useEffect(() => {
		if (!isMounted || !isPositioned) return;
		const frameId = requestAnimationFrame(() => setIsVisible(true));
		return () => cancelAnimationFrame(frameId);
	}, [isMounted, isPositioned, setIsVisible]);
}
