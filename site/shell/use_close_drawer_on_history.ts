import { useEffect } from 'react';

import { useSidebar } from '#components/sidebar/use_sidebar';

/**
 * Back and Forward change the page without a click in the drawer: close it, so
 * that the page they show is not left behind it.
 */
export function useCloseDrawerOnHistory(): void {
	const { close } = useSidebar();

	useEffect(() => {
		window.addEventListener('popstate', close);
		return () => window.removeEventListener('popstate', close);
	}, [close]);
}
