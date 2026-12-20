import { useSyncExternalStore } from 'react';

import type { ColorMode } from '#theme/token_names.ts';

function subscribe(onChange: () => void): () => void {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributeFilter: ['class'] });
	return () => observer.disconnect();
}

function readColorMode(): ColorMode {
	return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/** The colour mode the document shows, whatever set it (toggle, system, another tab). */
export function useColorMode(): ColorMode {
	return useSyncExternalStore(subscribe, readColorMode);
}
