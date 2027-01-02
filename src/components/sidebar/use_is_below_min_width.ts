import { useCallback, useSyncExternalStore } from 'react';

function getQueryList(query: string | null): MediaQueryList | undefined {
	if (!query || typeof window.matchMedia !== 'function') return undefined;
	return window.matchMedia(query);
}

function getServerIsBelow(): boolean {
	return false;
}

/** `true` while the `min-width` query does not match. `false` without a query and on the server. */
export function useIsBelowMinWidth(query: string | null): boolean {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const queryList = getQueryList(query);
			queryList?.addEventListener('change', onChange);
			return () => queryList?.removeEventListener('change', onChange);
		},
		[query]
	);
	const getIsBelow = () => getQueryList(query)?.matches === false;

	return useSyncExternalStore(subscribe, getIsBelow, getServerIsBelow);
}
