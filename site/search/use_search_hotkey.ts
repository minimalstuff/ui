import { useEffect } from 'react';

import { openSearch } from '#site/search/open_search.tsx';

const SEARCH_KEY = 'k';

/** Opens the search on Ctrl K, or Cmd K on a Mac. */
export function useSearchHotkey(): void {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			const isShortcut =
				(event.ctrlKey || event.metaKey) &&
				!event.altKey &&
				event.key.toLowerCase() === SEARCH_KEY;
			if (!isShortcut) return;
			event.preventDefault();
			void openSearch();
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);
}
