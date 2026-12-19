import { type RefObject, useLayoutEffect } from 'react';

import { focusSidebarToggle } from '#components/sidebar/focus_sidebar_toggle';

/** Moves focus out of a column that collapses while holding it, to the button that reopens it. */
export function useSidebarCollapseFocus(
	isCollapsed: boolean,
	columnRef: RefObject<HTMLElement | null>,
	sidebarId: string
): void {
	useLayoutEffect(() => {
		const column = columnRef.current;
		if (!isCollapsed || !column?.contains(document.activeElement)) return;
		focusSidebarToggle(sidebarId, column);
	}, [isCollapsed, columnRef, sidebarId]);
}
