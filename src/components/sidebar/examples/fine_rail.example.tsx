import { useState } from 'react';

import { Badge } from '#components/badge/badge';
import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';

const COLLECTIONS = [
	'Inbox',
	'Recipes',
	'Photography',
	'Accessibility',
	'Architecture and interior design',
	'Internationalisation',
	'Travel',
	'Music',
	'Reading list for the summer holidays',
	'Typography',
	'Gardening',
	'Cycling',
];

export function FineRailExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow="never"
		>
			<div className="flex h-[32rem] items-start gap-3">
				<Sidebar
					label="Collections"
					collapsed="rail"
					railSize="sm"
					className="h-full"
				>
					{COLLECTIONS.map((collection) => (
						<SidebarLink
							key={collection}
							href={`#${encodeURIComponent(collection)}`}
							icon="ms-icon-check"
							aria-current={collection === 'Recipes' ? 'page' : undefined}
							end={
								collection === 'Inbox' ? (
									<Badge shape="count" size="xs" variant="solid">
										12
									</Badge>
								) : undefined
							}
						>
							{collection}
						</SidebarLink>
					))}
				</Sidebar>
				<SidebarToggle />
			</div>
		</SidebarProvider>
	);
}
