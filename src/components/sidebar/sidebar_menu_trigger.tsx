import type { ComponentProps } from 'react';

import { NavItemButtonElement } from '#components/shared/nav_item_button';
import { SidebarItemTooltip } from '#components/sidebar/sidebar_item_tooltip';

type SidebarMenuTriggerProps = ComponentProps<typeof NavItemButtonElement>;

/**
 * @internal the button of a `SidebarMenu`. `Menu` clones it with its handlers
 * and states, which have to reach the `<button>` through the tooltip.
 */
export function SidebarMenuTrigger(props: Readonly<SidebarMenuTriggerProps>) {
	const isExpanded = props['aria-expanded'] === true;

	return (
		<SidebarItemTooltip
			label={props.children}
			isDisabled={isExpanded}
			unstyled={props.unstyled ?? false}
		>
			<NavItemButtonElement {...props} />
		</SidebarItemTooltip>
	);
}
