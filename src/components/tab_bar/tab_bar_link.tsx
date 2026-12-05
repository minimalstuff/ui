import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';
import { TabBarItemContent } from '#components/tab_bar/tab_bar_item_content';
import {
	TAB_BAR_ITEM_LAYOUT_CLASSES,
	TAB_BAR_ITEM_STYLE_CLASSES,
} from '#components/tab_bar/tab_bar_item_styles';
import { type TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type TabBarLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	/** UnoCSS icon class, for example `i-mdi-home`. Decorative: the label names the link. */
	icon: string;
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
	const {
		icon,
		badge,
		children,
		radius,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof tabBarLinkProps>(
		'TabBarLink',
		tabBarLinkProps
	);

	return (
		<li className="ms-flex ms-min-w-0">
			<a
				{...rest}
				className={clsx(
					TAB_BAR_ITEM_LAYOUT_CLASSES,
					!unstyled && TAB_BAR_ITEM_STYLE_CLASSES,
					className
				)}
				{...slotAttribute('tab-bar-link')}
			>
				<TabBarItemContent
					icon={icon}
					badge={badge}
					radius={radius}
					unstyled={unstyled}
					pillSlot="tab-bar-link-pill"
					iconSlot="tab-bar-link-icon"
				>
					{children}
				</TabBarItemContent>
			</a>
		</li>
	);
}
