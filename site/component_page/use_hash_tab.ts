import { useSyncExternalStore } from 'react';

const HASH_EVENTS = ['hashchange', 'popstate', 'ms-site-navigate'] as const;

function subscribe(onChange: () => void): () => void {
	HASH_EVENTS.forEach((event) => window.addEventListener(event, onChange));
	return () => {
		HASH_EVENTS.forEach((event) => window.removeEventListener(event, onChange));
	};
}

function readHash(): string {
	return window.location.hash.slice(1);
}

type UseHashTabReturn = {
	activeIndex: number;
	selectIndex: (index: number) => void;
};

/** The open tab, kept in the address so it can be linked to. */
export function useHashTab(tabIds: readonly string[]): UseHashTabReturn {
	const hash = useSyncExternalStore(subscribe, readHash);
	const selectIndex = (index: number) => {
		window.history.replaceState(null, '', `#${tabIds[index]}`);
		window.dispatchEvent(new Event('hashchange'));
	};

	return { activeIndex: Math.max(tabIds.indexOf(hash), 0), selectIndex };
}
