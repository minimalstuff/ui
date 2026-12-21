import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { NavItemLinkElement } from '#components/shared/nav_item_link';
import { SidebarItemRow } from '#components/sidebar/sidebar_item_row';
import { SidebarItemTooltip } from '#components/sidebar/sidebar_item_tooltip';
import { type SidebarLinkDefaults } from '#components/sidebar/sidebar_link_defaults';
import { useSidebarItemVariant } from '#components/sidebar/use_sidebar_item_variant';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	/** An icon class (for example `i-mdi-home`) or an element such as an `<svg>`. Decorative: the label names the link. Without it, no room is reserved for an icon in the expanded column, and the initial of the label stands in for it in the icons and rail columns. */
	icon?: IconValue;
	/** The label. It names the link in every state of the sidebar. */
	children: ReactNode;
	/**
	 * A counter at the end of the row, for example a
	 * `<Badge shape="count" variant="solid">`, drawn on the icon once the sidebar
	 * is collapsed: an opaque one stays readable there. Part of the link's
	 * accessible name, so give the link a contextual `aria-label` that starts with
	 * the visible label, such as "Inbox, 12 unread". No control here: see `actions`.
	 */
	end?: ReactNode;
	/** Controls of the entry, such as a kebab `IconButton`, beside the link. Shown when the sidebar is expanded only. */
	actions?: ReactNode;
} & SidebarLinkDefaults;

export type { SidebarLinkDefaults } from '#components/sidebar/sidebar_link_defaults';

/**
 * A destination of a `Sidebar`: a row, an icon or a rail item depending on how
 * the sidebar is collapsed. Mark the current page with `aria-current="page"`.
 * `ref` and every other prop reach the `<a>`.
 */
export function SidebarLink(sidebarLinkProps: Readonly<SidebarLinkProps>) {
	const { end, actions, children, radius, unstyled, ...linkProps } =
		useComponentDefaults<typeof sidebarLinkProps>(
			'SidebarLink',
			sidebarLinkProps
		);
	const variant = useSidebarItemVariant('link', radius);

	return (
		<SidebarItemRow actions={actions} unstyled={unstyled ?? false}>
			<SidebarItemTooltip label={children} unstyled={unstyled ?? false}>
				<NavItemLinkElement
					{...linkProps}
					variant={variant}
					badge={end}
					radius={radius}
					unstyled={unstyled}
				>
					{children}
				</NavItemLinkElement>
			</SidebarItemTooltip>
		</SidebarItemRow>
	);
}
