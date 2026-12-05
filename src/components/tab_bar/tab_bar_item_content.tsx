import clsx from 'clsx';
import type { ReactNode } from 'react';

import { getRadiusClass, type Radius } from '#components/shared/radius';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';
import {
	TAB_BAR_BADGE_CLASSES,
	TAB_BAR_LABEL_CLASSES,
	TAB_BAR_PILL_LAYOUT_CLASSES,
	TAB_BAR_PILL_STYLE_CLASSES,
} from '#components/tab_bar/tab_bar_item_styles';

type TabBarItemContentProps = {
	icon: string;
	badge: ReactNode;
	radius: Radius | undefined;
	unstyled: boolean;
	pillSlot: UISlotName;
	iconSlot: UISlotName;
	children: ReactNode;
};

/** The label comes first in the DOM so the accessible name reads "label, then badge"; the pill is drawn above it. */
export function TabBarItemContent({
	icon,
	badge,
	radius,
	unstyled,
	pillSlot,
	iconSlot,
	children,
}: Readonly<TabBarItemContentProps>) {
	const hasBadge = badge !== undefined && badge !== null && badge !== false;

	return (
		<>
			<span className={TAB_BAR_LABEL_CLASSES}>{children}</span>{' '}
			<span
				className={clsx(
					TAB_BAR_PILL_LAYOUT_CLASSES,
					!unstyled && [
						TAB_BAR_PILL_STYLE_CLASSES,
						getRadiusClass(radius, 'pill'),
					]
				)}
				{...slotAttribute(pillSlot)}
			>
				<span
					className={clsx(icon, 'ms-h-6 ms-w-6')}
					aria-hidden="true"
					{...slotAttribute(iconSlot)}
				/>
				{hasBadge && (
					<span
						className={TAB_BAR_BADGE_CLASSES}
						{...slotAttribute('tab-bar-item-badge')}
					>
						{badge}
					</span>
				)}
			</span>
		</>
	);
}
