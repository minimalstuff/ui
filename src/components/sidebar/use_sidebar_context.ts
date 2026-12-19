import { useContext } from 'react';

import {
	SidebarContext,
	type SidebarContextValue,
} from '#components/sidebar/sidebar_context';

export function useSidebarContext(): SidebarContextValue {
	const context = useContext(SidebarContext);
	if (!context) {
		throw new Error(
			'Sidebar, SidebarToggle and useSidebar must be used inside a SidebarProvider'
		);
	}
	return context;
}
