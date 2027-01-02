import clsx from 'clsx';

import type { NavItemVariant } from '#components/shared/nav_item_variant';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { SIDEBAR_ITEM_DRAWINGS } from '#components/sidebar/sidebar_item_drawings';
import { useSidebarNarrowedDrawing } from '#components/sidebar/use_sidebar_narrowed_drawing';

const PART_SLOTS = {
	link: {
		slot: 'sidebar-link',
		pillSlot: 'sidebar-link-pill',
		iconSlot: 'sidebar-link-icon',
	},
	button: {
		slot: 'sidebar-button',
		pillSlot: 'sidebar-button-pill',
		iconSlot: 'sidebar-button-icon',
	},
	menu: {
		slot: 'sidebar-menu-button',
		pillSlot: 'sidebar-menu-button-pill',
		iconSlot: 'sidebar-menu-button-icon',
	},
} as const;

/** How one kind of sidebar entry is drawn in the current state of its column. */
export function useSidebarItemVariant(
	part: keyof typeof PART_SLOTS,
	radius: Radius | undefined
): NavItemVariant {
	const drawingName = useSidebarNarrowedDrawing() ?? 'line';
	const { drawing, activeItemClasses, activePillClasses } =
		SIDEBAR_ITEM_DRAWINGS[drawingName];

	return {
		...PART_SLOTS[part],
		badgeSlot: 'sidebar-item-badge',
		labelSlot: 'sidebar-item-label',
		drawing,
		activeItemClasses: clsx(
			activeItemClasses,
			// On a rail the radius is the pill's, which the shared item rounds.
			drawingName !== 'rail' && getRadiusClass(radius, 'control')
		),
		activePillClasses,
	};
}
