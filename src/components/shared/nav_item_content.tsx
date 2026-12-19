import clsx from 'clsx';
import type { ReactNode } from 'react';

import { STACKED_NAV_ITEM_DRAWING } from '#components/shared/nav_item_styles';
import type { NavItemVariant } from '#components/shared/nav_item_variant';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';

type NavItemContentProps = {
	variant: NavItemVariant;
	icon: string | undefined;
	avatar: ReactNode;
	badge: ReactNode;
	radius: Radius | undefined;
	unstyled: boolean;
	children: ReactNode;
};

/** The label comes first in the DOM so the accessible name reads "label, then badge"; the drawing places the pill. */
export function NavItemContent({
	variant,
	icon,
	avatar,
	badge,
	radius,
	unstyled,
	children,
}: Readonly<NavItemContentProps>) {
	const hasBadge = badge !== undefined && badge !== null && badge !== false;
	const drawing = variant.drawing ?? STACKED_NAV_ITEM_DRAWING;

	return (
		<>
			<span
				className={drawing.labelClasses}
				{...slotAttribute(variant.labelSlot)}
			>
				{children}
			</span>{' '}
			<span
				className={clsx(
					drawing.pillLayoutClasses,
					!unstyled && [
						drawing.pillStyleClasses,
						variant.activePillClasses,
						getRadiusClass(radius, 'pill'),
					]
				)}
				{...slotAttribute(variant.pillSlot)}
			>
				{avatar ?? (
					<span
						className={clsx(icon, drawing.iconClasses)}
						aria-hidden="true"
						{...slotAttribute(variant.iconSlot)}
					/>
				)}
				{hasBadge && (
					<span
						className={drawing.badgeClasses}
						{...slotAttribute(variant.badgeSlot)}
					>
						{badge}
					</span>
				)}
			</span>
		</>
	);
}
