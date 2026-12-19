import { useEffectEvent, useLayoutEffect } from 'react';

import { focusSidebarToggle } from '#components/sidebar/focus_sidebar_toggle';

/**
 * Moves focus to the toggle when content holding it leaves the page, as the
 * screen crosses the breakpoint: the drawer goes away, or the column empties.
 */
export function useSidebarRemovalFocus(
	findFocusedContainer: () => HTMLElement | null,
	sidebarId: string
): void {
	const findContainer = useEffectEvent(findFocusedContainer);

	useLayoutEffect(
		() => () => {
			const container = findContainer();
			if (!container) return;
			// Once the content is gone, and only if nothing else took the focus.
			queueMicrotask(() => {
				const focused = document.activeElement;
				if (focused && focused !== document.body) return;
				focusSidebarToggle(sidebarId, container);
			});
		},
		[sidebarId]
	);
}
