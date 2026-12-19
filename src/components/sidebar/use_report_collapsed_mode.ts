import { useLayoutEffect } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';

/** @internal tells the provider how the column collapses, for the toggle and `useSidebar` outside of it. */
export function useReportCollapsedMode(
	collapsedMode: SidebarCollapsedMode
): void {
	const { reportCollapsedMode } = useSidebarContext();

	useLayoutEffect(() => {
		reportCollapsedMode(collapsedMode);
		return () => reportCollapsedMode('hidden');
	}, [collapsedMode, reportCollapsedMode]);
}
