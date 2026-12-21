import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';

const COLLAPSED_MODES = ['hidden', 'icons', 'rail'] as const;

const ignoreOpenChange = (): void => undefined;

export function EntriesWithoutIconExample() {
	return (
		<div className="flex h-64 gap-6">
			{COLLAPSED_MODES.map((collapsed) => (
				<SidebarProvider
					key={collapsed}
					isOpen={collapsed === 'hidden'}
					onOpenChange={ignoreOpenChange}
					overlayBelow="never"
				>
					<Sidebar label={`Without icons, ${collapsed}`} collapsed={collapsed}>
						<SidebarLink href="#tunnels" aria-current="page">
							Tunnels
						</SidebarLink>
						<SidebarLink href="#projects">Projects</SidebarLink>
					</Sidebar>
				</SidebarProvider>
			))}
		</div>
	);
}
