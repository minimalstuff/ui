import { createContext } from 'react';

import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';

export type SidebarContextValue = {
	/** Whether the column is expanded, as the app holds it. */
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** `true` below the breakpoint, where the sidebar opens over the page. */
	isOverlay: boolean;
	isOverlayOpen: boolean;
	setIsOverlayOpen: (isOverlayOpen: boolean) => void;
	/** Id of the column, or of the dialog over the page. */
	sidebarId: string;
	/** The `UIProvider` default or the prop of the provider. */
	overlayBelow: SidebarOverlayBelow;
};

export const SidebarContext = createContext<SidebarContextValue | null>(null);
