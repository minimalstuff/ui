import clsx from 'clsx';

import type { SidebarDemoArgs } from '#components/sidebar/examples/demo_args.example';
import { DemoEntries } from '#components/sidebar/examples/demo_entries.example';
import { DemoFooter } from '#components/sidebar/examples/demo_footer.example';
import { Sidebar } from '#components/sidebar/sidebar';
import { useSidebar } from '#components/sidebar/use_sidebar';

type DemoSidebarProps = SidebarDemoArgs & {
	width: number | undefined;
	onWidthChange: (width: number | undefined) => void;
};

/** A header of the app's own: only the mark stays once the column is narrowed. */
function Brand() {
	const { isCollapsed } = useSidebar();

	return (
		<div
			className={clsx(
				'flex items-center gap-2 py-1 font-semibold text-gray-900 dark:text-gray-100',
				isCollapsed ? 'justify-center' : 'px-2'
			)}
		>
			<span
				aria-hidden="true"
				className="h-6 w-6 flex-none rounded-md bg-blue-600"
			/>
			<span className={clsx(isCollapsed ? 'sr-only' : 'truncate')}>My app</span>
		</div>
	);
}

export function DemoSidebar({
	width,
	onWidthChange,
	isResizable,
	...demoArgs
}: Readonly<DemoSidebarProps>) {
	return (
		<Sidebar
			label={demoArgs.label}
			side={demoArgs.side}
			collapsed={demoArgs.collapsed}
			collapsedTooltips={demoArgs.collapsedTooltips}
			minWidth={demoArgs.minWidth}
			maxWidth={demoArgs.maxWidth}
			radius={demoArgs.radius}
			as={demoArgs.as}
			unstyled={demoArgs.unstyled}
			className={demoArgs.className}
			headerClassName={demoArgs.headerClassName}
			contentClassName={demoArgs.contentClassName}
			footerClassName={demoArgs.footerClassName}
			overlayClassName={demoArgs.overlayClassName}
			backdropClassName={demoArgs.backdropClassName}
			closeButtonClassName={demoArgs.closeButtonClassName}
			resizeHandleClassName={demoArgs.resizeHandleClassName}
			width={width}
			onWidthChange={isResizable ? onWidthChange : undefined}
			header={<Brand />}
			footer={<DemoFooter {...demoArgs} />}
		>
			<DemoEntries {...demoArgs} />
		</Sidebar>
	);
}
