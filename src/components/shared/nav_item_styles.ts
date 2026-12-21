import clsx from 'clsx';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import type { NavItemDrawing } from '#components/shared/nav_item_drawing';

const NAV_ITEM_LAYOUT_CLASSES =
	'ms-group ms-flex ms-min-w-0 ms-flex-1 ms-flex-col ms-items-center ms-justify-center ms-gap-1 ms-text-center';

/** Active means the current page (a link) or an open surface (a button with `aria-expanded="true"`). Each family adds its own active colour. */
const NAV_ITEM_STYLE_CLASSES = clsx(
	'ms-min-h-14 ms-px-0.5 ms-text-xs ms-text-ink-subtle',
	'[&:not([aria-current=page]):not([aria-expanded=true]):hover]:ms-text-ink',
	'aria-[current=page]:ms-font-semibold aria-[expanded=true]:ms-font-semibold',
	ACTIVE_ITEM_FOCUS_OUTLINE
);

const NAV_ITEM_BUTTON_RESET_CLASSES =
	'ms-cursor-pointer ms-border-0 ms-bg-transparent ms-py-0 ms-font-base';

const NAV_ITEM_PILL_LAYOUT_CLASSES =
	'ms-relative ms-order-first ms-flex ms-max-w-full ms-items-center ms-justify-center';

const NAV_ITEM_PILL_STYLE_CLASSES = clsx(
	'ms-h-7 ms-w-14 ms-transition-colors ms-duration-normal',
	'group-[:not([aria-current=page]):not([aria-expanded=true]):hover]:ms-bg-neutral-soft'
);

const NAV_ITEM_BADGE_CLASSES =
	'ms-absolute -ms-top-1 ms-left-[calc(50%_+_var(--ms-spacing))] ms-flex';

const NAV_ITEM_LABEL_CLASSES = 'ms-self-stretch ms-truncate';

/** The icon above its label, as in `TabBar` and `NavRail`. */
export const STACKED_NAV_ITEM_DRAWING: NavItemDrawing = {
	layoutClasses: NAV_ITEM_LAYOUT_CLASSES,
	styleClasses: NAV_ITEM_STYLE_CLASSES,
	buttonResetClasses: NAV_ITEM_BUTTON_RESET_CLASSES,
	pillLayoutClasses: NAV_ITEM_PILL_LAYOUT_CLASSES,
	pillStyleClasses: NAV_ITEM_PILL_STYLE_CLASSES,
	badgeClasses: NAV_ITEM_BADGE_CLASSES,
	labelClasses: NAV_ITEM_LABEL_CLASSES,
	iconClasses: 'ms-icon-size-6',
	initialClasses:
		'ms-flex ms-icon-size-6 ms-items-center ms-justify-center ms-text-sm ms-font-semibold',
};
