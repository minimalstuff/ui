import { createContext } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';

export type SidebarContextValue = {
	/** Whether the column is expanded on screen: the preference of the app, unless the window is below `collapseBelow`. */
	isOpen: boolean;
	/** `true` below the breakpoint, where the sidebar opens over the page. */
	isOverlay: boolean;
	isOverlayOpen: boolean;
	/** Stable, so an app can list it in the dependencies of an effect. */
	toggle: () => void;
	/** Stable too. Only closes the sidebar over the page. */
	close: () => void;
	/** Id of the column, or of the dialog over the page. */
	sidebarId: string;
	/** The `UIProvider` default or the prop of the provider. */
	overlayBelow: SidebarOverlayBelow;
	/** The `collapsed` mode of the `Sidebar`, for what sits outside of it. */
	collapsedMode: SidebarCollapsedMode;
	/** Stable. The `Sidebar` calls it with its mode. */
	reportCollapsedMode: (collapsedMode: SidebarCollapsedMode) => void;
};

export const SidebarContext = createContext<SidebarContextValue | null>(null);
