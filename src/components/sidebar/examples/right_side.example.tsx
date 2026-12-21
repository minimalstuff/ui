import { DEFAULT_DEMO_ARGS } from '#components/sidebar/examples/demo_args.example';
import { SidebarDemoPage } from '#components/sidebar/examples/demo_page.example';

export function RightSideExample() {
	return (
		<SidebarDemoPage
			{...DEFAULT_DEMO_ARGS}
			label="Main, right side"
			side="right"
			radius="lg"
			collapsed="icons"
		/>
	);
}
