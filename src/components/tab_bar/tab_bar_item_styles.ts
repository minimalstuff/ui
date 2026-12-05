import clsx from 'clsx';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';

export const TAB_BAR_ITEM_LAYOUT_CLASSES =
	'ms-group ms-flex ms-min-w-0 ms-flex-1 ms-flex-col ms-items-center ms-justify-center ms-gap-1 ms-text-center';

/** Active means the current page (a link) or an open surface (a button with `aria-expanded="true"`). */
export const TAB_BAR_ITEM_STYLE_CLASSES = clsx(
	'ms-min-h-14 ms-px-0.5 ms-text-xs ms-text-ink-subtle',
	'[&:not([aria-current=page]):not([aria-expanded=true]):hover]:ms-text-ink',
	'aria-[current=page]:ms-font-semibold aria-[current=page]:ms-tab-bar-active-color',
	'aria-[expanded=true]:ms-font-semibold aria-[expanded=true]:ms-tab-bar-active-color',
	ACTIVE_ITEM_FOCUS_OUTLINE
);

export const TAB_BAR_PILL_LAYOUT_CLASSES =
	'ms-relative ms-order-first ms-flex ms-max-w-full ms-items-center ms-justify-center';

export const TAB_BAR_PILL_STYLE_CLASSES = clsx(
	'ms-h-7 ms-w-14 ms-transition-colors ms-duration-normal',
	'group-[:not([aria-current=page]):not([aria-expanded=true]):hover]:ms-bg-neutral-soft',
	'group-[[aria-current=page]]:ms-tab-bar-active-pill',
	'group-[[aria-expanded=true]]:ms-tab-bar-active-pill'
);

export const TAB_BAR_BADGE_CLASSES =
	'ms-absolute -ms-top-1 ms-left-[calc(50%_+_var(--ms-spacing))] ms-flex';

export const TAB_BAR_LABEL_CLASSES = 'ms-self-stretch ms-truncate';
