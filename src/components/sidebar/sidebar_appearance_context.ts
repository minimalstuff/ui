import { createContext } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { type SidebarRailSize } from '#components/sidebar/sidebar_rail_size';
import { type SidebarSide } from '#components/sidebar/sidebar_side';

/** What a `Sidebar` tells its column and its entries about how to draw themselves. */
export type SidebarAppearance = Readonly<{
	collapsedMode: SidebarCollapsedMode;
	railSize: SidebarRailSize;
	side: SidebarSide;
	hasCollapsedTooltips: boolean;
}>;

/** `null` outside a `Sidebar`. */
export const SidebarAppearanceContext = createContext<SidebarAppearance | null>(
	null
);
