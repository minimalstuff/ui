import { useSidebar } from '#components/sidebar/use_sidebar';
import {
	DEFAULT_COLLAPSE_NAVIGATION_LABEL,
	DEFAULT_EXPAND_NAVIGATION_LABEL,
	DEFAULT_HIDE_NAVIGATION_LABEL,
	DEFAULT_SHOW_NAVIGATION_LABEL,
} from '#components/ui_provider/ui_labels';
import { useLabels } from '#components/ui_provider/use_labels';

/**
 * @internal the name of `SidebarToggle`. A column that narrows stays on screen,
 * so it is expanded and collapsed rather than shown and hidden.
 */
export function useSidebarToggleLabel(isExpanded: boolean): string {
	const { isOverlay, collapsedMode } = useSidebar();
	const labels = useLabels();

	if (!isOverlay && collapsedMode !== 'hidden') {
		return isExpanded
			? (labels.collapseNavigation ?? DEFAULT_COLLAPSE_NAVIGATION_LABEL)
			: (labels.expandNavigation ?? DEFAULT_EXPAND_NAVIGATION_LABEL);
	}
	return isExpanded
		? (labels.hideNavigation ?? DEFAULT_HIDE_NAVIGATION_LABEL)
		: (labels.showNavigation ?? DEFAULT_SHOW_NAVIGATION_LABEL);
}
