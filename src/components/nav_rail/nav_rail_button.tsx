import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type NavRailButtonDefaults } from '#components/nav_rail/nav_rail_button_defaults';
import { NAV_RAIL_BUTTON_VARIANT } from '#components/nav_rail/nav_rail_item_variants';
import type { IconValue } from '#components/shared/icon_value';
import { NavItemButton } from '#components/shared/nav_item_button';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

type NavRailButtonGraphic =
	| {
			/** An icon class (for example `i-mdi-dots-horizontal`) or an element such as an `<svg>`. Decorative: the label names the button. */
			icon: IconValue;
			avatar?: never;
	  }
	| {
			/** Replaces the icon, for example the user's `<Avatar decorative size="xs" />` on an account button. It sits in the same pill, centred; the label names the button, so give the avatar `decorative`. */
			avatar: ReactNode;
			icon?: never;
	  };

export type NavRailButtonProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** The short label, on one line. It ends with an ellipsis when its column is too narrow, so keep it short. */
	children: ReactNode;
	/**
	 * Drawn at the top right of the icon pill and part of the item's accessible
	 * name, for example a `<Badge shape="count">`. A bare number says little:
	 * give the item a contextual `aria-label` that starts with the visible label,
	 * such as "More, 3 to review". Never a coloured dot alone.
	 */
	badge?: ReactNode;
} & NavRailButtonGraphic &
	NavRailButtonDefaults;

export type { NavRailButtonDefaults } from '#components/nav_rail/nav_rail_button_defaults';

/**
 * An action of a `NavRail` that is not a destination, such as opening a search or
 * a "More" sheet: a list item holding a `button`, drawn like a `NavRailLink`.
 * While the surface it opens is shown, set `aria-expanded="true"`: the item
 * then looks like the current link. Do not pass it as the `trigger` of `Menu`
 * or `Popover`, which wrap their trigger in an element that would sit between
 * the list and its item. For a menu use `NavRailMenu`; for a controlled surface
 * such as `BottomSheet`, open it from `onClick` and set `aria-haspopup="dialog"`
 * and `aria-expanded` yourself.
 * `ref` and every other prop reach the `<button>`.
 */
export function NavRailButton(
	navRailButtonProps: Readonly<NavRailButtonProps>
) {
	const itemProps = useComponentDefaults<typeof navRailButtonProps>(
		'NavRailButton',
		navRailButtonProps
	);

	return <NavItemButton {...itemProps} variant={NAV_RAIL_BUTTON_VARIANT} />;
}
