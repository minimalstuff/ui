import type { ComponentPropsWithRef, ReactNode } from 'react';

import { NAV_RAIL_LINK_VARIANT } from '#components/nav_rail/nav_rail_item_variants';
import { type NavRailLinkDefaults } from '#components/nav_rail/nav_rail_link_defaults';
import type { IconValue } from '#components/shared/icon_value';
import { NavItemLink } from '#components/shared/nav_item_link';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type NavRailLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	/** An icon class (for example `i-mdi-home`) or an element such as an `<svg>`. Decorative: the label names the link. */
	icon: IconValue;
	/** The short label, on one line. It ends with an ellipsis when its column is too narrow, so keep it short. */
	children: ReactNode;
	/**
	 * Drawn at the top right of the icon pill and part of the item's accessible
	 * name, for example a `<Badge shape="count">`. A bare number says little:
	 * give the item a contextual `aria-label` that starts with the visible label,
	 * such as "More, 3 to review". Never a coloured dot alone.
	 */
	badge?: ReactNode;
} & NavRailLinkDefaults;

export type { NavRailLinkDefaults } from '#components/nav_rail/nav_rail_link_defaults';

/**
 * One destination of a `NavRail`: a list item holding a link, with an icon in a
 * pill above a one-line label. Mark the link of the current page with
 * `aria-current="page"` (a router link such as TanStack Router's `createLink`
 * sets it for you): the label turns bold and coloured and the pill fills, so the
 * state never relies on colour alone. `ref` and every other prop reach the `<a>`.
 */
export function NavRailLink(navRailLinkProps: Readonly<NavRailLinkProps>) {
	const itemProps = useComponentDefaults<typeof navRailLinkProps>(
		'NavRailLink',
		navRailLinkProps
	);

	return <NavItemLink {...itemProps} variant={NAV_RAIL_LINK_VARIANT} />;
}
