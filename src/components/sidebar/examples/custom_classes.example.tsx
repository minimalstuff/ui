import { DEFAULT_DEMO_ARGS } from '#components/sidebar/examples/demo_args.example';
import { SidebarDemoPage } from '#components/sidebar/examples/demo_page.example';

export function CustomClassesExample() {
	return (
		<SidebarDemoPage
			{...DEFAULT_DEMO_ARGS}
			label="Main, custom classes"
			isResizable
			className="bg-blue-50 dark:bg-blue-950"
			headerClassName="bg-blue-100 dark:bg-blue-900"
			contentClassName="bg-blue-50 dark:bg-blue-950"
			footerClassName="bg-blue-100 dark:bg-blue-900"
			resizeHandleClassName="bg-blue-300 dark:bg-blue-700"
			overlayClassName="bg-blue-50 dark:bg-blue-950"
			backdropClassName="bg-blue-900/60"
			closeButtonClassName="bg-blue-200 dark:bg-blue-800"
		/>
	);
}
