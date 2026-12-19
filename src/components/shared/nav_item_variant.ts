import type { NavItemDrawing } from '#components/shared/nav_item_drawing';
import type { UISlotName } from '#components/shared/ui_slot';

/** What one family of navigation items (`TabBarLink`, `NavRailButton`…) changes in the shared item. */
export type NavItemVariant = {
	slot: UISlotName;
	pillSlot: UISlotName;
	iconSlot: UISlotName;
	badgeSlot: UISlotName;
	labelSlot: UISlotName;
	activeItemClasses: string;
	activePillClasses: string;
	/** Stacked, icon above the label, when omitted. */
	drawing?: NavItemDrawing;
};
