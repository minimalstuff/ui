import clsx from 'clsx';

import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import type { SidebarDemoArgs } from '#storybook/demos/sidebar/demo_args';
import { DemoSidebar } from '#storybook/demos/sidebar/demo_sidebar';
import { DemoToggle } from '#storybook/demos/sidebar/demo_toggle';
import { useDemoState } from '#storybook/demos/sidebar/use_demo_state';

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
