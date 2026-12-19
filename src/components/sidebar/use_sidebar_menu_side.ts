import { type MenuSide } from '#components/menu/menu_defaults';
import { useSidebarAppearance } from '#components/sidebar/use_sidebar_appearance';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';

/** Over the page there is no room beside the drawer: the menu opens above its button. */
export function useSidebarMenuSide(): MenuSide {
	const { side } = useSidebarAppearance();
	const { isOverlay } = useSidebarContext();
	if (isOverlay) return 'top';
	return side === 'left' ? 'right' : 'left';
}
