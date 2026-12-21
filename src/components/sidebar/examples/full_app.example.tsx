import { DEFAULT_DEMO_ARGS } from '#components/sidebar/examples/demo_args.example';
import { SidebarDemoPage } from '#components/sidebar/examples/demo_page.example';

export function FullAppExample() {
	return <SidebarDemoPage {...DEFAULT_DEMO_ARGS} label="Main, full app" />;
}
