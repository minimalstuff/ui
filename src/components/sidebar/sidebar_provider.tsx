import { type ReactNode, useCallback, useId, useMemo, useState } from 'react';

import { useStableCallback } from '#components/shared/use_stable_callback';
import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { SidebarContext } from '#components/sidebar/sidebar_context';
import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { useIsOverlay } from '#components/sidebar/use_is_overlay';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarProviderProps = {
	/** Whether the sidebar is expanded on wide screens. Store it where your app keeps its preferences. */
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** `md` when omitted. */
	overlayBelow?: SidebarOverlayBelow;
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
	children,
}: Readonly<SidebarProviderProps>) {
	const { overlayBelow = 'md' } = useComponentDefaults<{
		overlayBelow?: SidebarOverlayBelow | undefined;
	}>('Sidebar', { overlayBelow: overlayBelowProp });
	const isOverlay = useIsOverlay(overlayBelow);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);
	const sidebarId = useId();
	const [collapsedMode, reportCollapsedMode] =
		useState<SidebarCollapsedMode>('hidden');

	if (!isOverlay && isOverlayOpen) setIsOverlayOpen(false);

	const toggle = useStableCallback(() => {
		if (isOverlay) setIsOverlayOpen((wasOpen) => !wasOpen);
		else onOpenChange(!isOpen);
	});
	const close = useCallback(() => setIsOverlayOpen(false), []);
	const contextValue = useMemo(
		() => ({
			isOpen,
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
			isOpen,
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
