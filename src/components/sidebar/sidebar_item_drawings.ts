import clsx from 'clsx';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import type { NavItemDrawing } from '#components/shared/nav_item_drawing';
import { STACKED_NAV_ITEM_DRAWING } from '#components/shared/nav_item_styles';
import type { SidebarNarrowedDrawing } from '#components/sidebar/sidebar_collapsed_mode';

/** A row when the column is expanded, else the drawing of the narrowed mode. */
export type SidebarItemDrawingName = 'line' | SidebarNarrowedDrawing;

type SidebarItemDrawing = Readonly<{
	drawing: NavItemDrawing;
	activeItemClasses: string;
	activePillClasses: string;
}>;

/** A row or an icon alone is highlighted as a whole, the pill being no box of its own. */
const HIGHLIGHTED_ITEM = {
	activeItemClasses: clsx(
		'aria-[current=page]:ms-bg-selected-soft aria-[pressed=true]:ms-bg-selected-soft aria-[expanded=true]:ms-bg-selected-soft',
		'aria-[current=page]:ms-text-selected-ink aria-[pressed=true]:ms-text-selected-ink aria-[expanded=true]:ms-text-selected-ink',
		'aria-[current=page]:ms-font-semibold aria-[pressed=true]:ms-font-semibold aria-[expanded=true]:ms-font-semibold'
	),
	activePillClasses: '',
};

const HIGHLIGHTED_STYLE_CLASSES = clsx(
	'ms-py-0 ms-text-sm ms-text-ink ms-no-underline ms-transition-colors ms-duration-normal',
	'[&:not([aria-current=page]):not([aria-pressed=true]):not([aria-expanded=true]):hover]:ms-bg-neutral-soft',
	ACTIVE_ITEM_FOCUS_OUTLINE
);

/** In the row the initial has no place: an entry without an icon starts with its label. */
const INITIAL_CLASSES =
	'ms-flex ms-h-4.5 ms-w-4.5 ms-shrink-0 ms-items-center ms-justify-center ms-text-sm ms-font-semibold';

const HIGHLIGHTED_DRAWING = {
	buttonResetClasses:
		'ms-cursor-pointer ms-border-0 ms-bg-transparent ms-font-base',
	pillLayoutClasses: 'ms-contents',
	pillStyleClasses: '',
	iconClasses: 'ms-order-first ms-shrink-0 ms-icon-size-4.5',
	initialClasses: INITIAL_CLASSES,
};

const LINE_DRAWING: NavItemDrawing = {
	...HIGHLIGHTED_DRAWING,
	layoutClasses:
		'ms-group ms-relative ms-flex ms-min-w-0 ms-flex-1 ms-items-center ms-gap-2.5 ms-text-start',
	initialClasses: 'ms-hidden',
	styleClasses: clsx(HIGHLIGHTED_STYLE_CLASSES, 'ms-min-h-8 ms-px-2'),
	badgeClasses: 'ms-flex ms-shrink-0',
	labelClasses: 'ms-flex-1 ms-truncate',
};

const ICONS_DRAWING: NavItemDrawing = {
	...HIGHLIGHTED_DRAWING,
	layoutClasses:
		'ms-group ms-relative ms-flex ms-min-w-0 ms-flex-1 ms-items-center ms-justify-center',
	styleClasses: clsx(HIGHLIGHTED_STYLE_CLASSES, 'ms-min-h-8.5 ms-px-0'),
	badgeClasses:
		'ms-sidebar-compact-badge ms-absolute ms-top-0.5 -ms-right-1 ms-flex',
	labelClasses: 'ms-sr-only',
};

/** An icon alone says which one is current by colour only, which forced colours drop: a border remains. */
const FORCED_COLORS_ACTIVE_CLASSES = clsx(
	'aria-[current=page]:ms-border-thick aria-[pressed=true]:ms-border-thick aria-[expanded=true]:ms-border-thick',
	'aria-[current=page]:ms-border-transparent aria-[pressed=true]:ms-border-transparent aria-[expanded=true]:ms-border-transparent'
);

/** The item of a `NavRail`, which a pressed button highlights too. */
const RAIL_DRAWING: NavItemDrawing = {
	...STACKED_NAV_ITEM_DRAWING,
	layoutClasses:
		'ms-group ms-flex ms-min-w-0 ms-flex-1 ms-flex-col ms-items-center ms-justify-center ms-gap-0.5 ms-text-center',
	iconClasses: 'ms-icon-size-4.5',
	initialClasses: INITIAL_CLASSES,
	badgeClasses: `ms-sidebar-compact-badge ${STACKED_NAV_ITEM_DRAWING.badgeClasses}`,
	styleClasses: clsx(
		'ms-min-h-13 ms-px-0.5 ms-text-xs ms-text-ink ms-no-underline',
		'aria-[current=page]:ms-font-semibold aria-[pressed=true]:ms-font-semibold aria-[expanded=true]:ms-font-semibold',
		ACTIVE_ITEM_FOCUS_OUTLINE
	),
	pillStyleClasses: clsx(
		'ms-h-5.5 ms-w-9.5 ms-transition-colors ms-duration-normal',
		'group-[:not([aria-current=page]):not([aria-pressed=true]):not([aria-expanded=true]):hover]:ms-bg-neutral-soft'
	),
};

/** The `sm` rail: highlighted as a whole, its label on two lines at most, then cut. */
const FINE_RAIL_DRAWING: NavItemDrawing = {
	...HIGHLIGHTED_DRAWING,
	layoutClasses:
		'ms-group ms-relative ms-flex ms-min-w-0 ms-flex-1 ms-flex-col ms-items-center ms-justify-center ms-gap-0.75 ms-text-center',
	styleClasses: clsx(
		'ms-min-h-8.5 ms-px-0.5 ms-pt-1.5 ms-pb-1.25 ms-font-medium ms-text-ink-subtle ms-no-underline ms-transition-colors ms-duration-normal',
		'[&:not([aria-current=page]):not([aria-pressed=true]):not([aria-expanded=true]):hover]:ms-bg-neutral-soft',
		'[&:not([aria-current=page]):not([aria-pressed=true]):not([aria-expanded=true]):hover]:ms-text-ink',
		ACTIVE_ITEM_FOCUS_OUTLINE
	),
	pillLayoutClasses:
		'ms-relative ms-order-first ms-flex ms-h-5.5 ms-w-6 ms-shrink-0 ms-items-center ms-justify-center',
	badgeClasses:
		'ms-sidebar-compact-badge ms-absolute -ms-top-1 ms-left-3.5 ms-flex',
	labelClasses: 'ms-sidebar-fine-rail-label',
};

export const SIDEBAR_ITEM_DRAWINGS: Readonly<
	Record<SidebarItemDrawingName, SidebarItemDrawing>
> = {
	line: { drawing: LINE_DRAWING, ...HIGHLIGHTED_ITEM },
	icons: {
		drawing: ICONS_DRAWING,
		activeItemClasses: clsx(
			HIGHLIGHTED_ITEM.activeItemClasses,
			FORCED_COLORS_ACTIVE_CLASSES
		),
		activePillClasses: '',
	},
	'rail-sm': {
		drawing: FINE_RAIL_DRAWING,
		activeItemClasses: clsx(
			HIGHLIGHTED_ITEM.activeItemClasses,
			FORCED_COLORS_ACTIVE_CLASSES
		),
		activePillClasses: '',
	},
	rail: {
		drawing: RAIL_DRAWING,
		activeItemClasses:
			'aria-[current=page]:ms-text-selected-ink aria-[pressed=true]:ms-text-selected-ink aria-[expanded=true]:ms-text-selected-ink',
		activePillClasses:
			'group-[[aria-current=page]]:ms-bg-selected-soft group-[[aria-pressed=true]]:ms-bg-selected-soft group-[[aria-expanded=true]]:ms-bg-selected-soft',
	},
};
