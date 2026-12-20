import type { MenuItemBaseProps } from '#components/menu_item/menu_item_props';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import { IconColorSlot } from '#components/shared/icon_color_slot';

/**
 * Leading part of a menu row: the optional icon, then the label. The icon is
 * decoration — the label already says what the row does.
 */
export const MenuItemContent = ({
	icon,
	danger = false,
	unstyled = false,
	children,
}: Readonly<
	Pick<MenuItemBaseProps, 'icon' | 'danger' | 'unstyled' | 'children'>
>) => (
	<>
		{icon && (
			<IconColorSlot
				colorClassName={!danger && !unstyled ? 'ms-text-ink-subtle' : undefined}
				slot="menu-item-icon-color"
			>
				<DecorativeIcon
					icon={icon}
					className="ms-icon-size-4 ms-flex-shrink-0"
					slot="menu-item-icon"
				/>
			</IconColorSlot>
		)}
		{children}
	</>
);
