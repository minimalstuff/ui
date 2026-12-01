import type { MouseEvent } from 'react';

import { useMenuClose } from '#components/menu/menu_context';
import { MenuItemContent } from '#components/menu_item/menu_item_content';
import { MenuItemEnd } from '#components/menu_item/menu_item_end';
import type { MenuItemLinkProps } from '#components/menu_item/menu_item_props';
import {
	menuItemClasses,
	type MenuItemHoverClasses,
} from '#components/menu_item/menu_item_styles';
import { slotAttribute } from '#components/shared/ui_slot';

const EXTERNAL_TARGET = '_blank';
const EXTERNAL_REL = 'noopener noreferrer';

const HOVER_CLASSES: MenuItemHoverClasses = {
	default: 'hover:ms-bg-neutral-soft',
	danger: 'hover:ms-bg-danger-soft',
};

// `:enabled` only ever matches form controls, so this branch guards its hover
// state with `aria-disabled` + `pointer-events-none` instead.
const STATE_CLASSES = [
	'ms-no-underline',
	'aria-disabled:ms-pointer-events-none aria-disabled:ms-cursor-not-allowed aria-disabled:ms-opacity-disabled',
];

/**
 * The `<a>` half of `MenuItem`, for rows that navigate. A disabled link drops
 * its `href` and is marked `aria-disabled`, which keeps it out of the menu's
 * keyboard navigation just like a disabled button.
 */
export function MenuItemLink({
	icon,
	trailing,
	href,
	target,
	rel,
	danger = false,
	disabled = false,
	children,
	radius,
	unstyled = false,
	className,
	ref,
}: Readonly<MenuItemLinkProps>) {
	const closeMenu = useMenuClose();
	const isExternal = target === EXTERNAL_TARGET;

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		event.stopPropagation();
		closeMenu?.();
	};

	return (
		<a
			ref={ref}
			role="menuitem"
			tabIndex={-1}
			href={disabled ? undefined : href}
			target={target}
			rel={rel ?? (isExternal ? EXTERNAL_REL : undefined)}
			aria-disabled={disabled || undefined}
			onClick={handleClick}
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
			<MenuItemEnd trailing={trailing} unstyled={unstyled} />
		</a>
	);
}
