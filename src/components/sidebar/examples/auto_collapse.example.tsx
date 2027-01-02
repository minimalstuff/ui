import { useState } from 'react';

import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';

export function AutoCollapseExample() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow="never"
			collapseBelow={1100}
		>
			<div className="flex h-64 items-start gap-3">
				<Sidebar label="Library" collapsed="icons" className="h-full">
					<SidebarLink href="#home" icon="ms-icon-info">
						Home
					</SidebarLink>
					<SidebarLink href="#favorites" icon="ms-icon-check">
						Favorites
					</SidebarLink>
				</Sidebar>
				<div className="flex items-center gap-2 py-2 text-sm">
					<SidebarToggle />
					<span>Preference: {isOpen ? 'open' : 'closed'}</span>
				</div>
			</div>
		</SidebarProvider>
	);
}
