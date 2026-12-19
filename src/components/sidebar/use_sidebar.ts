import { useContext } from 'react';

import { SidebarAppearanceContext } from '#components/sidebar/sidebar_appearance_context';
import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';

export type UseSidebarReturn = {
	/** `true` below the breakpoint, where the sidebar opens over the page. */
	isOverlay: boolean;
	/** `true` when the column is collapsed. Always `false` over the page, which shows the sidebar expanded. */
	isCollapsed: boolean;
	collapsedMode: SidebarCollapsedMode;
	/** Opens or closes the sidebar over the page, expands or collapses it in the page. */
	toggle: () => void;
	/** Closes the sidebar over the page, after a navigation your links do not make. Does nothing when it sits in the page. */
	close: () => void;
};

/** The state of the closest `SidebarProvider`. */
export function useSidebar(): UseSidebarReturn {
	const context = useSidebarContext();
	const { isOpen, isOverlay, toggle, close } = context;
	const appearance = useContext(SidebarAppearanceContext);
	// Outside the `Sidebar`, only what it reported is known.
	const collapsedMode = appearance?.collapsedMode ?? context.collapsedMode;

	return {
		isOverlay,
		isCollapsed: !isOverlay && !isOpen,
		collapsedMode,
		toggle,
		close,
	};
}
