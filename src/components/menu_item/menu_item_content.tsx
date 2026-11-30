import clsx from 'clsx';

import type { MenuItemBaseProps } from '#components/menu_item/menu_item_props';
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
			>
				<span
					className={clsx(icon, 'ms-h-4 ms-w-4 ms-flex-shrink-0')}
					aria-hidden="true"
				/>
			</IconColorSlot>
		)}
		{children}
	</>
);
