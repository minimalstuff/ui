import { type ReactNode, useCallback, useId, useMemo, useState } from 'react';

import { useStableCallback } from '#components/shared/use_stable_callback';
import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { SidebarContext } from '#components/sidebar/sidebar_context';
import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { useIsOverlay } from '#components/sidebar/use_is_overlay';
import { useSidebarColumnOpen } from '#components/sidebar/use_sidebar_column_open';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarProviderProps = {
	/** Whether the sidebar is expanded on wide screens. Store it where your app keeps its preferences. */
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** `md` when omitted. */
	overlayBelow?: SidebarOverlayBelow;
	/**
	 * Window width, in px, below which the column collapses by itself; at that
	 * width and above it follows `isOpen`. A toggle made below it is temporary:
	 * `onOpenChange` is not called, and the choice is forgotten when the window
	 * crosses the width. The drawer of `overlayBelow` takes precedence. Never
	 * when omitted.
	 */
	collapseBelow?: number;
	children: ReactNode;
};

/**
 * Holds what `Sidebar`, `SidebarToggle` and `useSidebar` share, so the button
 * can sit anywhere in the page. Over the page (small screens) the sidebar has
 * its own open state, closed at first and closed again on a wide screen.
 */
export function SidebarProvider({
	isOpen,
	onOpenChange,
	overlayBelow: overlayBelowProp,
	collapseBelow: collapseBelowProp,
	children,
}: Readonly<SidebarProviderProps>) {
	const { overlayBelow = 'md', collapseBelow } = useComponentDefaults<{
		overlayBelow?: SidebarOverlayBelow | undefined;
		collapseBelow?: number | undefined;
	}>('Sidebar', {
		overlayBelow: overlayBelowProp,
		collapseBelow: collapseBelowProp,
	});
	const { isColumnOpen, toggleColumn } = useSidebarColumnOpen({
		isOpen,
		onOpenChange,
		collapseBelow,
	});
	const isOverlay = useIsOverlay(overlayBelow);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);
	const sidebarId = useId();
	const [collapsedMode, reportCollapsedMode] =
		useState<SidebarCollapsedMode>('hidden');

	if (!isOverlay && isOverlayOpen) setIsOverlayOpen(false);

	const toggle = useStableCallback(() => {
		if (isOverlay) setIsOverlayOpen((wasOpen) => !wasOpen);
		else toggleColumn();
	});
	const close = useCallback(() => setIsOverlayOpen(false), []);
	const contextValue = useMemo(
		() => ({
			isOpen: isColumnOpen,
			isOverlay,
			isOverlayOpen,
			toggle,
			close,
			sidebarId,
			overlayBelow,
			collapsedMode,
			reportCollapsedMode,
		}),
		[
			isColumnOpen,
			isOverlay,
			isOverlayOpen,
			toggle,
			close,
			sidebarId,
			overlayBelow,
			collapsedMode,
		]
	);

	return <SidebarContext value={contextValue}>{children}</SidebarContext>;
}
