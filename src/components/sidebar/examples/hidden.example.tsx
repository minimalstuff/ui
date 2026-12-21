import { FOLDED_DEMO_ARGS } from '#components/sidebar/examples/demo_args.example';
import { SidebarDemoPreview } from '#components/sidebar/examples/demo_preview.example';

export function HiddenExample() {
	return (
		<SidebarDemoPreview
			{...FOLDED_DEMO_ARGS}
			label="Workspace, hidden"
			collapsed="hidden"
		/>
	);
}
