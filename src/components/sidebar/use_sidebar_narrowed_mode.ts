import { type SidebarNarrowedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { useSidebar } from '#components/sidebar/use_sidebar';
import { useSidebarAppearance } from '#components/sidebar/use_sidebar_appearance';

/** The mode the column is narrowed to, `null` when it is expanded, hidden or over the page. */
export function useSidebarNarrowedMode(): SidebarNarrowedMode | null {
	const { isCollapsed } = useSidebar();
	const { collapsedMode } = useSidebarAppearance();
	if (!isCollapsed || collapsedMode === 'hidden') return null;
	return collapsedMode;
}
