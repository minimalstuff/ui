import clsx from 'clsx';

import { CONTROL_BG, SURFACE_BORDER } from '#components/shared/surface_tokens';
import { type SidebarNarrowedDrawing } from '#components/sidebar/sidebar_collapsed_mode';
import { type SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { type SidebarSide } from '#components/sidebar/sidebar_side';

/** Below the breakpoint the column is hidden by CSS, so a server render never shows it on a small screen. */
export const COLUMN_DISPLAY_CLASSES: Record<SidebarOverlayBelow, string> = {
	md: 'ms-sidebar-column-md',
	lg: 'ms-sidebar-column-lg',
	xl: 'ms-sidebar-column-xl',
	never: 'ms-flex',
};

export const COLUMN_LAYOUT_CLASSES =
	'ms-flex-col ms-flex-none ms-sticky ms-top-0 ms-max-h-dvh ms-min-w-0 ms-min-h-0';

export const COLUMN_STYLE_CLASSES = clsx(
	'ms-scheme ms-font-base ms-text-sm ms-text-ink',
	CONTROL_BG,
	SURFACE_BORDER
);

/** The border sits on the edge facing the page. */
export const COLUMN_BORDER_CLASSES: Record<SidebarSide, string> = {
	left: 'ms-border-r',
	right: 'ms-border-l',
};

/** The content stays against the edge facing the page, so it moves with that edge as the column narrows. */
export const CONTENT_ANCHOR_CLASSES: Record<SidebarSide, string> = {
	left: 'ms-self-end',
	right: 'ms-self-start',
};

/** The width of a narrowed column, plus the safe area of the edge it is on. */
export const NARROWED_WIDTH_CLASSES: Record<
	SidebarNarrowedDrawing,
	Record<SidebarSide, string>
> = {
	icons: {
		left: 'ms-sidebar-icons-width-left',
		right: 'ms-sidebar-icons-width-right',
	},
	rail: {
		left: 'ms-sidebar-rail-width-left',
		right: 'ms-sidebar-rail-width-right',
	},
	'rail-sm': {
		left: 'ms-sidebar-rail-sm-width-left',
		right: 'ms-sidebar-rail-sm-width-right',
	},
};

/**
 * Narrowed content takes its new layout at once and stays against the edge of
 * the screen, so it does not move while the column does.
 */
export const NARROWED_ANCHOR_CLASSES: Record<SidebarSide, string> = {
	left: 'ms-self-start',
	right: 'ms-self-end',
};

/** Takes from the content width what the column border takes from its own. */
export const CONTENT_INSET_CLASSES: Record<SidebarSide, string> = {
	left: 'ms-sidebar-inset-left',
	right: 'ms-sidebar-inset-right',
};

/** `visibility` waits for the end of the width transition when the column closes. */
export const COLLAPSED_CLASSES = '!ms-w-0 !ms-border-0 ms-invisible';

export const TRANSITION_CLASSES = 'ms-sidebar-transition';

export const HEADER_CLASSES = 'ms-flex-shrink-0';

/**
 * A scrollbar would push the icons of a collapsed column off its centre, so it
 * is not drawn there: the content still scrolls by wheel, touch and keyboard.
 */
export const NARROWED_CONTENT_CLASSES =
	'ms-overflow-x-hidden !ms-[scrollbar-width:none]';

/** A shadow at the bottom of the content while more entries are below it. */
export const SCROLL_SHADOW_CLASSES = 'ms-sidebar-scroll-shadow';

type SidebarSectionPaddings = Readonly<{
	header: string;
	content: string;
	footer: string;
}>;

const FOOTER_BORDER_CLASSES = clsx(
	'ms-mb-2 ms-border-t ms-pt-1.5',
	SURFACE_BORDER
);

export const SECTION_CLASSES: SidebarSectionPaddings = {
	header: 'ms-px-1.5 ms-pt-2',
	content: 'ms-px-1.5 ms-py-2',
	footer: clsx('ms-mx-1.5', FOOTER_BORDER_CLASSES),
};

/** Thinner sides, so the labels of a `sm` rail keep their room. */
export const FINE_RAIL_SECTION_CLASSES: SidebarSectionPaddings = {
	header: 'ms-px-1.25 ms-pt-2',
	content: 'ms-px-1.25 ms-py-2',
	footer: clsx('ms-mx-1.25', FOOTER_BORDER_CLASSES),
};
