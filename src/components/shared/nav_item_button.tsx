import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { NavItemContent } from '#components/shared/nav_item_content';
import { STACKED_NAV_ITEM_DRAWING } from '#components/shared/nav_item_styles';
import type { NavItemVariant } from '#components/shared/nav_item_variant';
import type { Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';

type NavItemButtonProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	variant: NavItemVariant;
	icon?: IconValue;
	avatar?: ReactNode;
	children: ReactNode;
	badge?: ReactNode;
	radius?: Radius;
	unstyled?: boolean;
};

/** The `<button>` of a navigation item, without the list item around it: for a trigger that needs its own wrapper, such as `Menu`. */
export function NavItemButtonElement({
	variant,
	icon,
	avatar,
	badge,
	children,
	radius,
	unstyled = false,
	className,
	...rest
}: Readonly<NavItemButtonProps>) {
	const drawing = variant.drawing ?? STACKED_NAV_ITEM_DRAWING;

	return (
		<button
			{...rest}
			type="button"
			className={clsx(
				drawing.layoutClasses,
				!unstyled && [
					drawing.buttonResetClasses,
					drawing.styleClasses,
					variant.activeItemClasses,
				],
				className
			)}
			{...slotAttribute(variant.slot)}
		>
			<NavItemContent
				variant={variant}
				icon={icon}
				avatar={avatar}
				badge={badge}
				radius={radius}
				unstyled={unstyled}
			>
				{children}
			</NavItemContent>
		</button>
	);
}

export function NavItemButton(props: Readonly<NavItemButtonProps>) {
	return (
		<li className="ms-flex ms-min-w-0">
			<NavItemButtonElement {...props} />
		</li>
	);
}
