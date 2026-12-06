import clsx from 'clsx';

import type { NavItemVariant } from '#components/shared/nav_item_variant';

const ACTIVE_ITEM_CLASSES = clsx(
	'aria-[current=page]:ms-tab-bar-active-color',
	'aria-[expanded=true]:ms-tab-bar-active-color'
);

const ACTIVE_PILL_CLASSES = clsx(
	'group-[[aria-current=page]]:ms-tab-bar-active-pill',
	'group-[[aria-expanded=true]]:ms-tab-bar-active-pill'
);

export const TAB_BAR_LINK_VARIANT: NavItemVariant = {
	slot: 'tab-bar-link',
	pillSlot: 'tab-bar-link-pill',
	iconSlot: 'tab-bar-link-icon',
	badgeSlot: 'tab-bar-item-badge',
	labelSlot: 'tab-bar-item-label',
	activeItemClasses: ACTIVE_ITEM_CLASSES,
	activePillClasses: ACTIVE_PILL_CLASSES,
};

export const TAB_BAR_BUTTON_VARIANT: NavItemVariant = {
	slot: 'tab-bar-button',
	pillSlot: 'tab-bar-button-pill',
	iconSlot: 'tab-bar-button-icon',
	badgeSlot: 'tab-bar-item-badge',
	labelSlot: 'tab-bar-item-label',
	activeItemClasses: ACTIVE_ITEM_CLASSES,
	activePillClasses: ACTIVE_PILL_CLASSES,
};
