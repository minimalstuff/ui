import { useContext } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { SidebarCollapsedModeContext } from '#components/sidebar/sidebar_collapsed_mode_context';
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
	const { isOpen, onOpenChange, isOverlay, isOverlayOpen, setIsOverlayOpen } =
		useSidebarContext();
	const collapsedMode = useContext(SidebarCollapsedModeContext);

	const toggle = () => {
		if (isOverlay) setIsOverlayOpen(!isOverlayOpen);
		else onOpenChange(!isOpen);
	};
	const close = () => setIsOverlayOpen(false);

	return {
		isOverlay,
		isCollapsed: !isOverlay && !isOpen,
		collapsedMode,
		toggle,
		close,
	};
}
