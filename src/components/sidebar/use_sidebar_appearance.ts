import { useContext } from 'react';

import {
	type SidebarAppearance,
	SidebarAppearanceContext,
} from '#components/sidebar/sidebar_appearance_context';

/** An entry outside a `Sidebar` draws as in an expanded one. */
const OUTSIDE_SIDEBAR_APPEARANCE: SidebarAppearance = {
	collapsedMode: 'hidden',
	railSize: 'md',
	side: 'left',
	hasCollapsedTooltips: true,
};

/** @internal the appearance of the surrounding `Sidebar`, for its column and its entries. */
export function useSidebarAppearance(): SidebarAppearance {
	return useContext(SidebarAppearanceContext) ?? OUTSIDE_SIDEBAR_APPEARANCE;
}
