import type { ReactNode } from 'react';

import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';

export type SidebarEntryMode = 'expanded' | 'icons' | 'rail';

type SidebarEntryFrameProps = {
	mode: SidebarEntryMode;
	/** Unique in the gallery: it names the landmark. */
	label: string;
	children: ReactNode;
};

function ignoreOpenChange(): void {}

/** A column in the mode a state of a sidebar entry asks for. */
export function SidebarEntryFrame({
	mode,
	label,
	children,
}: Readonly<SidebarEntryFrameProps>) {
	return (
		<SidebarProvider
			isOpen={mode === 'expanded'}
			onOpenChange={ignoreOpenChange}
			overlayBelow="never"
		>
			<div className="flex h-24 w-72">
				<Sidebar
					unstyled
					label={label}
					collapsed={mode === 'expanded' ? undefined : mode}
				>
					{children}
				</Sidebar>
			</div>
		</SidebarProvider>
	);
}
