import type { MouseEvent } from 'react';

import { useMenuClose } from '#components/menu/menu_context';
import { MenuItemContent } from '#components/menu_item/menu_item_content';
import { MenuItemEnd } from '#components/menu_item/menu_item_end';
import type { MenuItemButtonProps } from '#components/menu_item/menu_item_props';
import {
	menuItemClasses,
	type MenuItemHoverClasses,
} from '#components/menu_item/menu_item_styles';
import { slotAttribute } from '#components/shared/ui_slot';

const HOVER_CLASSES: MenuItemHoverClasses = {
	default: 'hover:enabled:ms-bg-neutral-soft',
	danger: 'hover:enabled:ms-bg-danger-soft',
};

const STATE_CLASSES = [
	'disabled:ms-cursor-not-allowed disabled:ms-opacity-disabled',
];

/**
 * The `<button>` half of `MenuItem`, for rows that run an action rather than
 * navigate. Selecting one closes the enclosing menu, if there is one.
 */
export function MenuItemButton({
	icon,
	trailing,
	onClick,
	selected,
	danger = false,
	disabled = false,
	children,
	radius,
	unstyled = false,
	className,
	ref,
}: Readonly<MenuItemButtonProps>) {
	const closeMenu = useMenuClose();
	const isOption = selected !== undefined;

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();
		onClick(event);
		closeMenu?.();
	};

	return (
		<button
			ref={ref}
			type="button"
			role={isOption ? 'menuitemradio' : 'menuitem'}
			aria-checked={selected}
			tabIndex={-1}
			onClick={handleClick}
			disabled={disabled}
			className={menuItemClasses({
				hoverClasses: HOVER_CLASSES,
				stateClasses: STATE_CLASSES,
				danger,
				unstyled,
				radius,
				className,
			})}
			{...slotAttribute('menu-item')}
		>
			<MenuItemContent icon={icon} danger={danger} unstyled={unstyled}>
				{children}
			</MenuItemContent>
			<MenuItemEnd
				trailing={trailing}
				selected={selected}
				unstyled={unstyled}
			/>
		</button>
	);
}
