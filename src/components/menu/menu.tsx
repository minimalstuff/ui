import { MenuBase, type MenuProps } from '#components/menu/menu_base';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { MenuAlign } from '#components/menu/menu_align';
export type { MenuProps } from '#components/menu/menu_base';
export type { MenuDefaults, MenuSide } from '#components/menu/menu_defaults';

/**
 * A dropdown anchored to `trigger` (e.g. a kebab `IconButton`): click to
 * open, click again/click outside/Escape to close, or ArrowDown/ArrowUp on
 * the closed trigger to open focused on the first/last item respectively.
 * `children` is made of `MenuItem`s, optionally wrapped in `MenuGroup`s and
 * split by `MenuSeparator`s. `UIProvider` can set its side, align, radius and
 * classes for every menu below it.
 *
 * For "right-click anywhere on this area" instead of a specific trigger
 * button, use `ContextMenu`.
 */
export function Menu(menuProps: Readonly<MenuProps>) {
	const mergedProps = useComponentDefaults('Menu', menuProps);

	return <MenuBase {...mergedProps} />;
}
