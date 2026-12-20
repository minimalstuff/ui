import type { ComponentPropsWithRef, ReactNode } from 'react';

import { MenuBase } from '#components/menu/menu_base';
import { NAV_RAIL_MENU_VARIANT } from '#components/nav_rail/nav_rail_item_variants';
import { type NavRailMenuDefaults } from '#components/nav_rail/nav_rail_menu_defaults';
import type { IconValue } from '#components/shared/icon_value';
import { NavItemButtonElement } from '#components/shared/nav_item_button';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const MENU_WRAPPER_CLASSES = 'ms-min-w-0 ms-flex-1';

type NavRailMenuGraphic =
	| {
			/** An icon class (for example `i-mdi-account`) or an element such as an `<svg>`. Decorative: `label` names the button. */
			icon: IconValue;
			avatar?: never;
	  }
	| {
			/** Replaces the icon, typically the user's `<Avatar decorative size="xs" />`. It sits in the same pill, centred; `label` names the button, so give the avatar `decorative`. */
			avatar: ReactNode;
			icon?: never;
	  };

export type NavRailMenuProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** The short label of the button, on one line. It ends with an ellipsis when its column is too narrow, so keep it short. */
	label: ReactNode;
	/** The menu: `MenuItem`s, optionally wrapped in `MenuGroup`s and split by `MenuSeparator`s. */
	children: ReactNode;
	/**
	 * Drawn at the top right of the icon pill and part of the item's accessible
	 * name, like `badge` on `NavRailButton`: give the button a contextual
	 * `aria-label` that starts with the visible label.
	 */
	badge?: ReactNode;
} & NavRailMenuGraphic &
	NavRailMenuDefaults;

export type { NavRailMenuDefaults } from '#components/nav_rail/nav_rail_menu_defaults';

/**
 * An account or "More" menu in a `NavRail`: a list item holding a `Menu` whose
 * trigger is drawn like a `NavRailButton`, so it has the rail's width, height
 * and focus ring. `Menu` sets `aria-haspopup="menu"` and `aria-expanded` on the
 * button, and the item looks like the current link while the menu is open.
 * `label` names the button and `children` are the menu's items. `ref` and every
 * other prop reach the `<button>`. For an action that opens anything else, use
 * `NavRailButton`.
 */
export function NavRailMenu(navRailMenuProps: Readonly<NavRailMenuProps>) {
	const {
		label,
		children,
		side = 'right',
		align = 'end',
		panelClassName,
		...buttonProps
	} = useComponentDefaults<typeof navRailMenuProps>(
		'NavRailMenu',
		navRailMenuProps
	);

	return (
		<li className="ms-flex ms-min-w-0">
			<MenuBase
				slotPrefix="nav-rail-menu"
				side={side}
				align={align}
				panelClassName={panelClassName}
				className={MENU_WRAPPER_CLASSES}
				trigger={
					<NavItemButtonElement
						{...buttonProps}
						variant={NAV_RAIL_MENU_VARIANT}
					>
						{label}
					</NavItemButtonElement>
				}
			>
				{children}
			</MenuBase>
		</li>
	);
}
