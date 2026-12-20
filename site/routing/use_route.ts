import { useSyncExternalStore } from 'react';

import { parseRoute, type Route } from '#site/routing/parse_route.ts';

const NAVIGATION_EVENTS = ['popstate', 'ms-site-navigate'] as const;

function subscribe(onChange: () => void): () => void {
	NAVIGATION_EVENTS.forEach((event) =>
		window.addEventListener(event, onChange)
	);
	return () => {
		NAVIGATION_EVENTS.forEach((event) =>
			window.removeEventListener(event, onChange)
		);
	};
}

function readPathname(): string {
	return window.location.pathname;
}

export function useRoute(): Route {
	const pathname = useSyncExternalStore(subscribe, readPathname);
	return parseRoute(pathname, import.meta.env.BASE_URL);
}
