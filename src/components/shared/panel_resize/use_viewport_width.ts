import { useSyncExternalStore } from 'react';

function subscribeToResize(notify: () => void): () => void {
	window.addEventListener('resize', notify);
	return () => window.removeEventListener('resize', notify);
}

function subscribeToNothing(): () => void {
	return () => {};
}

function getViewportWidth(): number {
	return window.innerWidth;
}

function getServerViewportWidth(): null {
	return null;
}

/** `null` on the server, while hydrating and while `isNeeded` is `false`. */
export function useViewportWidth(isNeeded: boolean): number | null {
	return useSyncExternalStore<number | null>(
		isNeeded ? subscribeToResize : subscribeToNothing,
		isNeeded ? getViewportWidth : getServerViewportWidth,
		getServerViewportWidth
	);
}
