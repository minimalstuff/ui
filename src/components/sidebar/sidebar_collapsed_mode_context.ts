import { createContext } from 'react';

import { type SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';

export const SidebarCollapsedModeContext =
	createContext<SidebarCollapsedMode>('hidden');
