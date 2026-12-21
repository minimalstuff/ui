import clsx from 'clsx';

import type { SidebarDemoArgs } from '#components/sidebar/examples/demo_args.example';
import { DemoSidebar } from '#components/sidebar/examples/demo_sidebar.example';
import { DemoToggle } from '#components/sidebar/examples/demo_toggle.example';
import { useDemoState } from '#components/sidebar/examples/use_demo_state.example';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';

/** The column and its toggle in a fixed height, for the docs and the overview. */
export function SidebarDemoPreview(demoArgs: Readonly<SidebarDemoArgs>) {
	const { isOpen, setIsOpen, width, setWidth } = useDemoState(demoArgs);
	const shownWidth = width === undefined ? 'default' : `${width} px`;
	const fillHeight = clsx('h-full', demoArgs.className);
	// The entries of a rail are twice as tall: the column would scroll.
	const boxHeight = demoArgs.collapsed === 'rail' ? 'h-[40rem]' : 'h-[32rem]';

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow={demoArgs.overlayBelow}
		>
			<div
				className={clsx(
					'flex items-start gap-3',
					boxHeight,
					demoArgs.side === 'right' && 'flex-row-reverse'
				)}
			>
				<DemoSidebar
					{...demoArgs}
					className={fillHeight}
					width={width}
					onWidthChange={setWidth}
				/>
				<div className="flex items-center gap-2 py-2 text-sm">
					<DemoToggle {...demoArgs} />
					{demoArgs.isResizable && <span>Width: {shownWidth}</span>}
				</div>
			</div>
		</SidebarProvider>
	);
}
