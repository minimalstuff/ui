import { type RefObject, useLayoutEffect } from 'react';

import { focusSidebarToggle } from '#components/sidebar/focus_sidebar_toggle';

type SidebarCollapseFocusParams = Readonly<{
	isCollapsed: boolean;
	/** `true` when collapsing leaves nothing of the column. */
	isHidden: boolean;
	columnRef: RefObject<HTMLElement | null>;
	hasFocusRef: RefObject<boolean>;
	sidebarId: string;
}>;

/**
 * A narrowed column keeps its entries, but not the resize handle nor the
 * actions of an entry: the focus they held was dropped, or is about to be.
 */
function isLosingFocus(
	column: HTMLElement,
	isHidden: boolean,
	hadFocus: boolean
): boolean {
	const focused = document.activeElement;
	if (!focused || focused === document.body) return !isHidden && hadFocus;
	if (!column.contains(focused)) return false;
	return isHidden || focused.getClientRects().length === 0;
}

/** Moves focus out of what a collapsing column takes away, to the button that reopens it. */
export function useSidebarCollapseFocus({
	isCollapsed,
	isHidden,
	columnRef,
	hasFocusRef,
	sidebarId,
}: SidebarCollapseFocusParams): void {
	useLayoutEffect(() => {
		const column = columnRef.current;
		if (!isCollapsed || !column) return;
		if (!isLosingFocus(column, isHidden, hasFocusRef.current)) return;
		focusSidebarToggle(sidebarId, column);
	}, [isCollapsed, isHidden, columnRef, hasFocusRef, sidebarId]);
}
