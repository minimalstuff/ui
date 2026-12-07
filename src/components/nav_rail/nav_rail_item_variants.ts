import clsx from 'clsx';

import type { NavItemVariant } from '#components/shared/nav_item_variant';

const ACTIVE_ITEM_CLASSES = clsx(
	'aria-[current=page]:ms-nav-rail-active-color',
	'aria-[expanded=true]:ms-nav-rail-active-color'
);

const ACTIVE_PILL_CLASSES = clsx(
	'group-[[aria-current=page]]:ms-nav-rail-active-pill',
	'group-[[aria-expanded=true]]:ms-nav-rail-active-pill'
);

export const NAV_RAIL_LINK_VARIANT: NavItemVariant = {
	slot: 'nav-rail-link',
	pillSlot: 'nav-rail-link-pill',
	iconSlot: 'nav-rail-link-icon',
	badgeSlot: 'nav-rail-item-badge',
	labelSlot: 'nav-rail-item-label',
	activeItemClasses: ACTIVE_ITEM_CLASSES,
	activePillClasses: ACTIVE_PILL_CLASSES,
};

export const NAV_RAIL_BUTTON_VARIANT: NavItemVariant = {
	slot: 'nav-rail-button',
	pillSlot: 'nav-rail-button-pill',
	iconSlot: 'nav-rail-button-icon',
	badgeSlot: 'nav-rail-item-badge',
	labelSlot: 'nav-rail-item-label',
	activeItemClasses: ACTIVE_ITEM_CLASSES,
	activePillClasses: ACTIVE_PILL_CLASSES,
};

export const NAV_RAIL_MENU_VARIANT: NavItemVariant = {
	slot: 'nav-rail-menu-button',
	pillSlot: 'nav-rail-menu-button-pill',
	iconSlot: 'nav-rail-menu-button-icon',
	badgeSlot: 'nav-rail-item-badge',
	labelSlot: 'nav-rail-item-label',
	activeItemClasses: ACTIVE_ITEM_CLASSES,
	activePillClasses: ACTIVE_PILL_CLASSES,
};
