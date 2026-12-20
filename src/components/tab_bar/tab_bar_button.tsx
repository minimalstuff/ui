import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { NavItemButton } from '#components/shared/nav_item_button';
import { type TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button_defaults';
import { TAB_BAR_BUTTON_VARIANT } from '#components/tab_bar/tab_bar_item_variants';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type TabBarButtonProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** An icon class (for example `i-mdi-dots-horizontal`) or an element such as an `<svg>`. Decorative: the label names the button. */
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
} & TabBarButtonDefaults;

export type { TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button_defaults';

/**
 * An action of a `TabBar` that is not a destination, such as opening a search or
 * a "More" sheet: a list item holding a `button`, drawn like a `TabBarLink`.
 * While the surface it opens is shown, set `aria-expanded="true"`: the item
 * then looks like the current link. Do not pass it as the `trigger` of `Menu`
 * or `Popover`, which wrap their trigger in an element that would sit between
 * the list and its item: open a controlled surface such as `BottomSheet` from
 * `onClick`, and set `aria-haspopup="dialog"` and `aria-expanded` yourself.
 * `ref` and every other prop reach the `<button>`.
 */
export function TabBarButton(tabBarButtonProps: Readonly<TabBarButtonProps>) {
	const itemProps = useComponentDefaults<typeof tabBarButtonProps>(
		'TabBarButton',
		tabBarButtonProps
	);

	return <NavItemButton {...itemProps} variant={TAB_BAR_BUTTON_VARIANT} />;
}
