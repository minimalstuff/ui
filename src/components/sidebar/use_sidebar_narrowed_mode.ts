import { type SidebarNarrowedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { useSidebar } from '#components/sidebar/use_sidebar';

/** The mode the column is narrowed to, `null` when it is expanded, hidden or over the page. */
export function useSidebarNarrowedMode(): SidebarNarrowedMode | null {
	const { isCollapsed, collapsedMode } = useSidebar();
	if (!isCollapsed || collapsedMode === 'hidden') return null;
	return collapsedMode;
}
