import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import type { SidebarDemoArgs } from '#storybook/demos/sidebar/demo_args';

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
