import clsx from 'clsx';
import type { ReactNode } from 'react';

import { DecorativeIcon } from '#components/shared/decorative_icon';
import { deriveInitial } from '#components/shared/derive_initial';
import { getLabelText } from '#components/shared/get_label_text';
import type { IconValue } from '#components/shared/icon_value';
import type { NavItemDrawing } from '#components/shared/nav_item_drawing';
import { STACKED_NAV_ITEM_DRAWING } from '#components/shared/nav_item_styles';
import type { NavItemVariant } from '#components/shared/nav_item_variant';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

type NavItemContentProps = {
	variant: NavItemVariant;
	icon: IconValue | undefined;
	avatar: ReactNode;
	badge: ReactNode;
	radius: Radius | undefined;
	unstyled: boolean;
	children: ReactNode;
};

type NavItemGraphicProps = {
	icon: IconValue | undefined;
	initial: string;
	drawing: NavItemDrawing;
	slot: UISlotName;
};

/** The icon of an item, or the initial of its label: the drawing hides the initial where an entry without an icon starts with its label. */
function NavItemGraphic({
	icon,
	initial,
	drawing,
	slot,
}: Readonly<NavItemGraphicProps>) {
	if (icon !== undefined) {
		return (
			<DecorativeIcon icon={icon} className={drawing.iconClasses} slot={slot} />
		);
	}

	return (
		<span
			className={drawing.initialClasses}
			aria-hidden="true"
			{...slotAttribute(slot)}
		>
			{initial}
		</span>
	);
}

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
					<NavItemGraphic
						icon={icon}
						initial={deriveInitial(getLabelText(children))}
						drawing={drawing}
						slot={variant.iconSlot}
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
