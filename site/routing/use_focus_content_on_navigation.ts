import { useEffect, useRef } from 'react';

import { focusContent } from '#site/shell/focus_content.ts';

/** After a change of page, not on the first one, starts the reader at its top. */
export function useFocusContentOnNavigation(pageKey: string): void {
	const shownPage = useRef(pageKey);

	useEffect(() => {
		if (shownPage.current === pageKey) return;
		shownPage.current = pageKey;
		window.scrollTo(0, 0);
		focusContent();
	}, [pageKey]);
}
