import type { SidebarDemoArgs } from '#components/sidebar/examples/demo_args.example';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';

export const DemoToggle = ({
	toggleVariant,
	toggleColor,
	toggleSize,
	toggleRadius,
	toggleUnstyled,
}: Readonly<SidebarDemoArgs>) => (
	<SidebarToggle
		variant={toggleVariant}
		color={toggleColor}
		size={toggleSize}
		radius={toggleRadius}
		unstyled={toggleUnstyled}
	/>
);
