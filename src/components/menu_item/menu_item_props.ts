import type {
	HTMLAttributeAnchorTarget,
	MouseEvent,
	ReactNode,
	Ref,
} from 'react';

import type { MenuItemDefaults } from '#components/menu_item/menu_item_defaults';
import type { IconValue } from '#components/shared/icon_value';

export type MenuItemBaseProps = {
	/** A decorative icon before the label: an icon class (for example `i-mdi-home`) or an element such as an `<svg>`. */
	icon?: IconValue;
	/**
	 * Content pinned to the end of the row, dimmed by default — a `Kbd`, the
	 * current value of a setting. Keep it inert: the whole row is already the
	 * control, so anything focusable or separately clickable in here breaks
	 * both the menu's keyboard navigation and its `menuitem` semantics.
	 *
	 * It sits inside the row, so it is part of what the row announces:
	 * "Theme, Dark" for a value, "Shortcuts, Command K" for a shortcut. That
	 * is usually what you want; pass already-hidden content if it is not.
	 */
	trailing?: ReactNode;
	/** Marks a destructive action with the danger colour. */
	danger?: boolean;
	/** Makes the row inert: it cannot be clicked and the keyboard navigation skips it. */
	disabled?: boolean;
	/** The label of the row. */
	children: ReactNode;
} & MenuItemDefaults;

export type MenuItemButtonProps = MenuItemBaseProps & {
	/** Runs when the row is chosen; the enclosing menu then closes. A `MenuItem` takes either this or `href`. */
	onClick: (event: MouseEvent<HTMLButtonElement>) => void;
	/**
	 * Turns the item into one option of a choice: it reports as
	 * `menuitemradio`, carries `aria-checked`, and shows a check mark when
	 * true. Leave it out for plain actions — an unset `selected` is not the
	 * same as `false`, which reads as "an option, currently not the one".
	 */
	selected?: boolean;
	href?: never;
	target?: never;
	rel?: never;
	/** Ref to the underlying `<button>`. */
	ref?: Ref<HTMLButtonElement>;
};

export type MenuItemLinkProps = MenuItemBaseProps & {
	/** Turns the row into a native link to this address; it is mutually exclusive with `onClick`. */
	href: string;
	/** Where the link opens, like the native `target` attribute. */
	target?: HTMLAttributeAnchorTarget;
	/** Relationship of the link, like the native `rel` attribute. */
	rel?: string;
	onClick?: never;
	/** Ref to the underlying `<a>`. */
	ref?: Ref<HTMLAnchorElement>;
};

export type MenuItemProps = MenuItemButtonProps | MenuItemLinkProps;
