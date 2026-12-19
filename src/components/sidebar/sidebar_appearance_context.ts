import { createContext } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { type SidebarSide } from '#components/sidebar/sidebar_side';

/** What a `Sidebar` tells its column and its entries about how to draw themselves. */
export type SidebarAppearance = Readonly<{
	collapsedMode: SidebarCollapsedMode;
	side: SidebarSide;
	hasCollapsedTooltips: boolean;
}>;

export const SidebarAppearanceContext = createContext<SidebarAppearance>({
	collapsedMode: 'hidden',
	side: 'left',
	hasCollapsedTooltips: true,
});
