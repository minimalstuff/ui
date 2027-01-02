import { type ReactNode } from 'react';

import type { PanelResizeControl } from '#components/shared/panel_resize/panel_resize_props';
import { type SidebarDefaults } from '#components/sidebar/sidebar_defaults';

export type SidebarProps = Omit<
	SidebarDefaults,
	'overlayBelow' | 'collapseBelow'
> &
	PanelResizeControl & {
		/** Names the navigation landmark, and titles the dialog of the small screen. */
		label: string;
		/** `nav` when omitted; `aside` for a sidebar that does not navigate. */
		as?: 'nav' | 'aside';
		/** Free content. Mounted once: in the column, or in the dialog of the small screen. */
		children: ReactNode;
		/** Above the content, typically a logo. */
		header?: ReactNode;
		/** Pinned below the content, typically an account menu. */
		footer?: ReactNode;
	};

/** The props of the two renderings of `Sidebar`, its own defaults applied. */
export type ResolvedSidebarProps = SidebarProps &
	Required<Pick<SidebarProps, 'side' | 'as' | 'unstyled'>>;
