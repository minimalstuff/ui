import clsx from 'clsx';

import { AppBar } from '#components/app_bar/app_bar';
import type { SidebarDemoArgs } from '#components/sidebar/examples/demo_args.example';
import { DemoSidebar } from '#components/sidebar/examples/demo_sidebar.example';
import { DemoToggle } from '#components/sidebar/examples/demo_toggle.example';
import { useDemoState } from '#components/sidebar/examples/use_demo_state.example';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';

/** A whole page: an `AppBar` holds the toggle, the column sits next to the content. */
export function SidebarDemoPage(demoArgs: Readonly<SidebarDemoArgs>) {
	const { isOpen, setIsOpen, width, setWidth } = useDemoState(demoArgs);
	const shownWidth = width === undefined ? 'default' : `${width} px`;

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow={demoArgs.overlayBelow}
		>
			<div className="flex min-h-[34rem] flex-col">
				<AppBar start={<DemoToggle {...demoArgs} />} title="Tunneler" />
				<div
					className={clsx(
						'flex flex-1',
						demoArgs.side === 'right' && 'flex-row-reverse'
					)}
				>
					<DemoSidebar {...demoArgs} width={width} onWidthChange={setWidth} />
					<main className="min-w-0 flex-1 p-6 text-sm">
						<h1 className="mb-4 text-lg font-medium">Dashboard</h1>
						<p>The page stays next to the navigation.</p>
						{demoArgs.isResizable && (
							<p className="mt-2">Width of the sidebar: {shownWidth}</p>
						)}
					</main>
				</div>
			</div>
		</SidebarProvider>
	);
}
