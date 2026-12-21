import { MenuItemButton } from '#components/menu_item/menu_item_button';
import { MenuItemLink } from '#components/menu_item/menu_item_link';
import type { MenuItemProps } from '#components/menu_item/menu_item_props';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type {
	MenuItemButtonProps,
	MenuItemLinkProps,
	MenuItemProps,
} from '#components/menu_item/menu_item_props';
export type { MenuItemDefaults } from '#components/menu_item/menu_item_defaults';

/**
 * A row inside a `Menu` or `ContextMenu`, at any depth: the menu collects
 * `[role="menuitem"]`/`[role="menuitemradio"]` across all its descendants
 * for keyboard navigation, and close-on-select travels through React
 * context rather than the DOM tree. `MenuGroup` relies on that to wrap the
 * items it names.
 *
 * Renders either a `<button>` (pass `onClick`) or a native `<a>` (pass
 * `href`, plus optional `target`/`rel`); the two are mutually exclusive.
 * A disabled link drops its `href` and is marked `aria-disabled`, which
 * keeps it out of the menu's keyboard navigation just like a disabled
 * button. `UIProvider` can set its radius and classes for every item.
 *
 * Works standalone outside a `Menu`/`ContextMenu` too (e.g. in isolation on
 * the docs site): `onClick` still fires, it just won't auto-close anything.
 */
export function MenuItem(menuItemProps: Readonly<MenuItemProps>) {
	const mergedProps = useComponentDefaults<typeof menuItemProps>(
		'MenuItem',
		menuItemProps
	);

	if (mergedProps.href !== undefined) {
		return <MenuItemLink {...mergedProps} />;
	}

	return <MenuItemButton {...mergedProps} />;
}
