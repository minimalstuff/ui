import clsx from 'clsx';
import type { ReactNode } from 'react';

import {
	NAV_ITEM_BADGE_CLASSES,
	NAV_ITEM_LABEL_CLASSES,
	NAV_ITEM_PILL_LAYOUT_CLASSES,
	NAV_ITEM_PILL_STYLE_CLASSES,
} from '#components/shared/nav_item_styles';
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

/** The label comes first in the DOM so the accessible name reads "label, then badge"; the pill is drawn above it. */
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

	return (
		<>
			<span
				className={NAV_ITEM_LABEL_CLASSES}
				{...slotAttribute(variant.labelSlot)}
			>
				{children}
			</span>{' '}
			<span
				className={clsx(
					NAV_ITEM_PILL_LAYOUT_CLASSES,
					!unstyled && [
						NAV_ITEM_PILL_STYLE_CLASSES,
						variant.activePillClasses,
						getRadiusClass(radius, 'pill'),
					]
				)}
				{...slotAttribute(variant.pillSlot)}
			>
				{avatar ?? (
					<span
						className={clsx(icon, 'ms-icon-size-6')}
						aria-hidden="true"
						{...slotAttribute(variant.iconSlot)}
					/>
				)}
				{hasBadge && (
					<span
						className={NAV_ITEM_BADGE_CLASSES}
						{...slotAttribute(variant.badgeSlot)}
					>
						{badge}
					</span>
				)}
			</span>
		</>
	);
}
