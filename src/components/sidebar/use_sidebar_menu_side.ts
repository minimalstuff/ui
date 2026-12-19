import { useContext } from 'react';

import { type MenuSide } from '#components/menu/menu_defaults';
import { SidebarAppearanceContext } from '#components/sidebar/sidebar_appearance_context';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';

/** Over the page there is no room beside the drawer: the menu opens above its button. */
export function useSidebarMenuSide(): MenuSide {
	const { side } = useContext(SidebarAppearanceContext);
	const { isOverlay } = useSidebarContext();
	if (isOverlay) return 'top';
	return side === 'left' ? 'right' : 'left';
}
