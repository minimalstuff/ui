import { type ReactNode, useId, useState } from 'react';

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

	if (!isOverlay && isOverlayOpen) setIsOverlayOpen(false);

	return (
		<SidebarContext
			value={{
				isOpen,
				onOpenChange,
				isOverlay,
				isOverlayOpen,
				setIsOverlayOpen,
				sidebarId,
				overlayBelow,
			}}
		>
			{children}
		</SidebarContext>
	);
}
