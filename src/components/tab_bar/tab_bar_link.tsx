import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { NavItemLink } from '#components/shared/nav_item_link';
import { TAB_BAR_LINK_VARIANT } from '#components/tab_bar/tab_bar_item_variants';
import { type TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type TabBarLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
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
} & TabBarLinkDefaults;

export type { TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';

/**
 * One destination of a `TabBar`: a list item holding a link, with an icon in a
 * pill above a one-line label. Mark the link of the current page with
 * `aria-current="page"` (a router link such as TanStack Router's `createLink`
 * sets it for you): the label turns bold and coloured and the pill fills, so the
 * state never relies on colour alone. `ref` and every other prop reach the `<a>`.
 */
export function TabBarLink(tabBarLinkProps: Readonly<TabBarLinkProps>) {
	const itemProps = useComponentDefaults<typeof tabBarLinkProps>(
		'TabBarLink',
		tabBarLinkProps
	);

	return <NavItemLink {...itemProps} variant={TAB_BAR_LINK_VARIANT} />;
}
