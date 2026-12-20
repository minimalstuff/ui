import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { NavItemContent } from '#components/shared/nav_item_content';
import { STACKED_NAV_ITEM_DRAWING } from '#components/shared/nav_item_styles';
import type { NavItemVariant } from '#components/shared/nav_item_variant';
import type { Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';

type NavItemLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	variant: NavItemVariant;
	icon?: IconValue;
	avatar?: ReactNode;
	children: ReactNode;
	badge?: ReactNode;
	radius?: Radius;
	unstyled?: boolean;
};

/** The `<a>` of a navigation item, without the list item around it. */
export function NavItemLinkElement({
	variant,
	icon,
	avatar,
	badge,
	children,
	radius,
	unstyled = false,
	className,
	...rest
}: Readonly<NavItemLinkProps>) {
	const drawing = variant.drawing ?? STACKED_NAV_ITEM_DRAWING;

	return (
		<a
			{...rest}
			className={clsx(
				drawing.layoutClasses,
				!unstyled && [drawing.styleClasses, variant.activeItemClasses],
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
		</a>
	);
}

export function NavItemLink(props: Readonly<NavItemLinkProps>) {
	return (
		<li className="ms-flex ms-min-w-0">
			<NavItemLinkElement {...props} />
		</li>
	);
}
