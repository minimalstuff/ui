import { type ComponentPropsWithRef, type MouseEvent } from 'react';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { type SidebarToggleDefaults } from '#components/sidebar/sidebar_toggle_defaults';
import { useSidebar } from '#components/sidebar/use_sidebar';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';
import {
	DEFAULT_HIDE_NAVIGATION_LABEL,
	DEFAULT_SHOW_NAVIGATION_LABEL,
} from '#components/ui_provider/ui_labels';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

export type { SidebarToggleDefaults } from '#components/sidebar/sidebar_toggle_defaults';

export type SidebarToggleProps = Omit<
	ComponentPropsWithRef<'button'>,
	'aria-label' | 'aria-expanded' | 'aria-controls' | 'children' | 'color'
> &
	SidebarToggleDefaults;

/**
 * The button that shows and hides the `Sidebar` of the closest
 * `SidebarProvider`. Put it anywhere inside the provider.
 */
export function SidebarToggle(
	sidebarToggleProps: Readonly<SidebarToggleProps>
) {
	const {
		size = 'md',
		unstyled = false,
		radius,
		variant,
		color,
		onClick,
		...buttonProps
	} = useComponentDefaults<typeof sidebarToggleProps>(
		'SidebarToggle',
		sidebarToggleProps
	);
	const { isOpen, isOverlayOpen, sidebarId } = useSidebarContext();
	const { isOverlay, toggle } = useSidebar();
	const labels = useLabels();

	const isExpanded = isOverlay ? isOverlayOpen : isOpen;
	const label = isExpanded
		? (labels.hideNavigation ?? DEFAULT_HIDE_NAVIGATION_LABEL)
		: (labels.showNavigation ?? DEFAULT_SHOW_NAVIGATION_LABEL);
	const styleProps = unstyled ? { unstyled } : { radius, variant, color };
	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		onClick?.(event);
		if (!event.defaultPrevented) toggle();
	};

	return (
		<IconButtonBase
			{...buttonProps}
			{...styleProps}
			size={size}
			icon="ms-icon-sidebar"
			aria-label={label}
			aria-expanded={isExpanded}
			// Over the page the sidebar does not exist until it opens.
			aria-controls={isOverlay && !isOverlayOpen ? undefined : sidebarId}
			aria-haspopup={isOverlay ? 'dialog' : undefined}
			onClick={handleClick}
			slotName="sidebar-toggle"
			// `aria-controls` is absent while the drawer is closed.
			data-ms-sidebar-toggle={sidebarId}
		/>
	);
}
