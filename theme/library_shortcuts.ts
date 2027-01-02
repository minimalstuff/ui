const TOAST_OFFSET_TOP =
	'var(--ms-toast-offset-top,calc(calc(var(--ms-spacing)_*_4)_+_env(safe-area-inset-top)))';
const TOAST_OFFSET_BOTTOM =
	'var(--ms-toast-offset-bottom,calc(calc(var(--ms-spacing)_*_4)_+_env(safe-area-inset-bottom)))';
const SHEET_AVAILABLE_HEIGHT =
	'calc(100dvh_-_var(--ms-keyboard-inset,0px)_-_env(safe-area-inset-top))';
const TOASTER_ITEM_CLOSED = 'data-[state=closed]:ms-opacity-0';
const TOASTER_ITEM_SLIDE_LEFT =
	'sm:motion-safe:data-[state=closed]:-ms-translate-x-4';
const TOASTER_ITEM_SLIDE_RIGHT =
	'sm:motion-safe:data-[state=closed]:ms-translate-x-4';
const TOASTER_ITEM_SLIDE_UP =
	'sm:motion-safe:data-[state=closed]:-ms-translate-y-2';
const TOASTER_ITEM_SLIDE_DOWN =
	'sm:motion-safe:data-[state=closed]:ms-translate-y-2';
const TOASTER_ITEM_PHONE_TOP =
	'max-sm:motion-safe:data-[state=closed]:-ms-translate-y-2';
const TOASTER_ITEM_PHONE_BOTTOM =
	'max-sm:motion-safe:data-[state=closed]:ms-translate-y-2';

/**
 * `SidePanel` shortcuts for one breakpoint: below it the panel is fixed over
 * the page and slides, from it up the panel is a sticky column in the page
 * flow whose width grows from 0 and shrinks back.
 */
function buildSidePanelShortcuts(breakpoint: string): Record<string, string> {
	return {
		[`ms-side-panel-layout-${breakpoint}`]: `ms-fixed ms-inset-y-0 ms-z-40 ms-shadow-dialog ${breakpoint}:ms-sticky ${breakpoint}:ms-top-0 ${breakpoint}:ms-bottom-auto ${breakpoint}:ms-z-auto ${breakpoint}:ms-h-dvh ${breakpoint}:ms-flex-none ${breakpoint}:ms-shadow-none`,
		[`ms-side-panel-edge-right-${breakpoint}`]: `ms-right-0 ${breakpoint}:ms-right-auto`,
		[`ms-side-panel-edge-left-${breakpoint}`]: `ms-left-0 ${breakpoint}:ms-left-auto`,
		[`ms-side-panel-offscreen-right-${breakpoint}`]: `ms-translate-x-full ${breakpoint}:ms-translate-x-0 motion-reduce:ms-translate-x-0`,
		[`ms-side-panel-offscreen-left-${breakpoint}`]: `-ms-translate-x-full ${breakpoint}:ms-translate-x-0 motion-reduce:ms-translate-x-0`,
		[`ms-side-panel-closed-${breakpoint}`]: `${breakpoint}:motion-reduce:data-[state=closed]:ms-hidden motion-reduce:data-[state=closed]:ms-invisible`,
		[`ms-side-panel-collapsed-${breakpoint}`]: `${breakpoint}:motion-safe:!ms-w-0`,
		[`ms-side-panel-raised-${breakpoint}`]: `${breakpoint}:!ms-z-10`,
		[`ms-side-panel-transition-${breakpoint}`]: `ms-transition-transform ${breakpoint}:ms-[transition-property:width] ms-duration-normal ms-ease-out motion-reduce:!ms-transition-none`,
	};
}

/** The column of `Sidebar` shows from the breakpoint up only: below it, the sidebar is a drawer. */
function buildSidebarShortcuts(breakpoint: string): Record<string, string> {
	return {
		[`ms-sidebar-column-${breakpoint}`]: `ms-hidden ${breakpoint}:ms-flex`,
	};
}

/**
 * `AppBar` shortcuts for one breakpoint: below it the bar has two columns,
 * `start` and `end` on the first row and the title on its own row under them;
 * from it up the title is back in the middle.
 */
function buildAppBarStackShortcuts(breakpoint: string): Record<string, string> {
	return {
		[`ms-app-bar-stack-${breakpoint}`]: `ms-grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${breakpoint}:ms-grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]`,
		[`ms-app-bar-stack-title-${breakpoint}`]: `ms-order-last ms-col-span-2 ${breakpoint}:ms-order-none ${breakpoint}:ms-col-span-1`,
	};
}

/**
 * Library-namespaced `ms-*` shortcuts hold every base + media-variant
 * combination. A consumer stylesheet loaded after `style.css` never generates
 * `ms-*` classes, so it cannot override the media rule at equal specificity.
 */
export const LIBRARY_SHORTCUTS: Readonly<Record<string, string>> = {
	'ms-scheme': 'ms-[color-scheme:var(--ms-color-scheme)]',
	// The box of an icon given as an element: it takes the size class of its owner, its `<svg>` fills it.
	'ms-icon-element':
		'ms-inline-flex ms-items-center ms-justify-center [&>svg]:ms-size-full',
	// The two lines are the pill's `::after`; its outline is the focus indicator of the handle.
	'ms-resize-pill':
		"ms-block ms-relative ms-w-2 ms-h-9 ms-rounded-pill ms-border ms-border-border ms-bg-surface after:ms-content-[''] after:ms-absolute after:ms-inset-x-0.5 after:ms-inset-y-2 after:ms-border-l after:ms-border-r after:ms-border-ink-subtle group-[:focus-visible]:ms-outline-solid group-[:focus-visible]:ms-outline-focus-width group-[:focus-visible]:ms-outline-offset-focus-width group-[:focus-visible]:ms-outline-focus ms-opacity-100 [@media(hover:hover)]:ms-opacity-0 ms-transition-opacity ms-duration-fast group-[:hover]:ms-opacity-100 group-[:focus-visible]:ms-opacity-100 group-[[data-dragging]]:ms-opacity-100 motion-reduce:ms-transition-none",
	'ms-drawer-width-sm': 'ms-w-full sm:ms-w-[22.5rem]',
	'ms-drawer-width-md': 'ms-w-full sm:ms-w-[26.25rem]',
	'ms-drawer-width-lg': 'ms-w-full sm:ms-w-[32.5rem]',
	'ms-drawer-offscreen-right':
		'ms-translate-x-full motion-reduce:ms-translate-x-0',
	'ms-drawer-offscreen-left':
		'-ms-translate-x-full motion-reduce:ms-translate-x-0',
	'ms-drawer-transition':
		'ms-transition-transform ms-duration-normal ms-ease-out motion-reduce:ms-transition-none',
	'ms-bottom-sheet-height-auto': `ms-max-h-[min(var(--ms-sheet-height,85svh),${SHEET_AVAILABLE_HEIGHT})]`,
	'ms-bottom-sheet-height-fixed': `ms-h-[var(--ms-sheet-height,85svh)] ms-max-h-[${SHEET_AVAILABLE_HEIGHT}]`,
	'ms-bottom-sheet-expanded':
		'ms-h-[calc(100dvh_-_var(--ms-keyboard-inset,0px))] ms-max-h-none ms-pt-[env(safe-area-inset-top)]',
	'ms-bottom-sheet-offscreen':
		'ms-translate-y-full motion-reduce:ms-translate-y-0',
	'ms-bottom-sheet-transition':
		'ms-[interpolate-size:allow-keywords] ms-[transition-property:translate,height] ms-duration-normal ms-ease-out motion-reduce:ms-transition-none',
	'ms-modal-backdrop-padding':
		'ms-pt-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-top))] ms-pr-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-right))] ms-pb-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-bottom))] ms-pl-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-left))] sm:ms-pt-[calc(calc(var(--ms-spacing)_*_12)_+_env(safe-area-inset-top))] sm:ms-pb-[calc(calc(var(--ms-spacing)_*_12)_+_env(safe-area-inset-bottom))] lg:ms-pt-[calc(calc(var(--ms-spacing)_*_20)_+_env(safe-area-inset-top))] lg:ms-pb-[calc(calc(var(--ms-spacing)_*_20)_+_env(safe-area-inset-bottom))]',
	'ms-button-press':
		'interactive:active:ms-scale-[var(--ms-press-scale)] motion-reduce:interactive:active:ms-scale-100',
	'ms-spinner-animated': 'motion-reduce:ms-hidden',
	'ms-spinner-static': 'ms-hidden motion-reduce:ms-inline-block',
	'ms-spinner-ring':
		'ms-inline-block ms-animate-ms-spin motion-reduce:ms-animate-ms-pulse',
	// Inside a control the ring takes its text colour, so it stays visible on a filled one.
	'ms-spinner-ring-color':
		'ms-text-primary [button_&]:ms-text-inherit [a_&]:ms-text-inherit [[role=button]_&]:ms-text-inherit [[data-ms-slot=badge]_&]:ms-text-inherit',
	'ms-modal-panel-closed':
		'ms-opacity-0 ms-scale-enter ms-enter-offset-y motion-reduce:ms-scale-100 motion-reduce:ms-translate-y-0',
	'ms-floating-panel-scroll':
		'ms-max-h-[var(--ms-floating-max-height)] ms-overflow-y-auto ms-overscroll-contain',
	'ms-menu-surface-closed':
		'ms-scale-enter ms-opacity-0 motion-reduce:ms-scale-100',
	'ms-tooltip-enter-top':
		'data-[state=closed]:ms-enter-offset-y motion-reduce:data-[state=closed]:ms-translate-y-0',
	'ms-tooltip-enter-bottom':
		'data-[state=closed]:ms-enter-offset-y-reverse motion-reduce:data-[state=closed]:ms-translate-y-0',
	'ms-tooltip-enter-left':
		'data-[state=closed]:ms-enter-offset-x motion-reduce:data-[state=closed]:ms-translate-x-0',
	'ms-tooltip-enter-right':
		'data-[state=closed]:ms-enter-offset-x-reverse motion-reduce:data-[state=closed]:ms-translate-x-0',
	'ms-switch-thumb-transition':
		'ms-transition ms-duration-normal ms-ease-in-out motion-reduce:ms-transition-none',
	'ms-toaster':
		'ms-fixed ms-z-[60] ms-pointer-events-none max-sm:ms-inset-x-0 max-sm:ms-px-4',
	'ms-toaster-bottom': `ms-bottom-[${TOAST_OFFSET_BOTTOM}] max-sm:[body:has([data-phone-layout=sheet][data-state=open])_&]:ms-bottom-auto max-sm:[body:has([data-phone-layout=sheet][data-state=open])_&]:ms-top-[${TOAST_OFFSET_TOP}] [body:has([data-bottom-sheet]:not([data-wide-layout=center])[data-state=open])_&]:ms-bottom-auto [body:has([data-bottom-sheet]:not([data-wide-layout=center])[data-state=open])_&]:ms-top-[${TOAST_OFFSET_TOP}] max-sm:[body:has([data-wide-layout=center][data-state=open])_&]:ms-bottom-auto max-sm:[body:has([data-wide-layout=center][data-state=open])_&]:ms-top-[${TOAST_OFFSET_TOP}] [body:has([data-modal-size=full][data-state=open])_&]:ms-bottom-auto [body:has([data-modal-size=full][data-state=open])_&]:ms-top-[${TOAST_OFFSET_TOP}]`,
	'ms-toaster-top': `ms-top-[${TOAST_OFFSET_TOP}]`,
	'ms-toaster-region-height': `ms-max-h-[calc(100dvh_-_${TOAST_OFFSET_TOP}_-_${TOAST_OFFSET_BOTTOM})]`,
	'ms-toaster-left':
		'sm:ms-left-[calc(calc(var(--ms-spacing)_*_4)_+_env(safe-area-inset-left))] sm:ms-w-[22rem]',
	'ms-toaster-right':
		'sm:ms-right-[calc(calc(var(--ms-spacing)_*_4)_+_env(safe-area-inset-right))] sm:ms-w-[22rem]',
	'ms-toaster-center': 'sm:ms-left-1/2 sm:-ms-translate-x-1/2 sm:ms-w-[22rem]',
	'ms-toaster-item-transition':
		'ms-transition ms-duration-fast ms-ease-out motion-reduce:ms-transition-opacity',
	'ms-toaster-item-top-left': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_LEFT} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-top-center': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_UP} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-top-right': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_RIGHT} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-bottom-left': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_LEFT} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toaster-item-bottom-center': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_DOWN} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toaster-item-bottom-right': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_RIGHT} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toast-timer-bar': 'ms-animate-ms-toast-timer motion-reduce:ms-hidden',
	'ms-modal-height-fixed':
		'ms-h-[calc(100vh_-_calc(var(--ms-spacing)_*_16)_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] sm:ms-h-[min(calc(var(--ms-spacing)_*_160),calc(100vh_-_calc(var(--ms-spacing)_*_40)_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom)))]',
	'ms-modal-sheet-backdrop':
		'ms-items-end ms-p-0 sm:ms-items-start sm:ms-pl-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-left))] sm:ms-pr-[calc(calc(var(--ms-spacing)_*_2)_+_env(safe-area-inset-right))] sm:ms-pt-[calc(calc(var(--ms-spacing)_*_12)_+_env(safe-area-inset-top))] sm:ms-pb-[calc(calc(var(--ms-spacing)_*_12)_+_env(safe-area-inset-bottom))] lg:ms-pt-[calc(calc(var(--ms-spacing)_*_20)_+_env(safe-area-inset-top))] lg:ms-pb-[calc(calc(var(--ms-spacing)_*_20)_+_env(safe-area-inset-bottom))]',
	'ms-modal-sheet-size-sm':
		'ms-modal-width ms-max-w-none sm:ms-modal-max-width-sm',
	'ms-modal-sheet-size-md':
		'ms-modal-width ms-max-w-none sm:ms-modal-max-width-md',
	'ms-modal-sheet-size-lg':
		'ms-modal-width ms-max-w-none sm:ms-modal-max-width-lg',
	'ms-modal-sheet-size-xl':
		'ms-modal-width ms-max-w-none sm:ms-modal-max-width-xl',
	'ms-modal-sheet-radius-none': 'ms-rounded-none',
	'ms-modal-sheet-radius-sm':
		'ms-rounded-t-sm ms-rounded-b-none sm:ms-rounded-sm',
	'ms-modal-sheet-radius-md':
		'ms-rounded-t-md ms-rounded-b-none sm:ms-rounded-md',
	'ms-modal-sheet-radius-lg':
		'ms-rounded-t-lg ms-rounded-b-none sm:ms-rounded-lg',
	'ms-modal-sheet-radius-xl':
		'ms-rounded-t-xl ms-rounded-b-none sm:ms-rounded-xl',
	'ms-modal-sheet-radius-dialog':
		'ms-rounded-t-dialog ms-rounded-b-none sm:ms-rounded-dialog',
	'ms-modal-sheet-radius-full':
		'ms-rounded-t-full ms-rounded-b-none sm:ms-rounded-full',
	'ms-modal-sheet-border':
		'ms-dialog-border max-sm:ms-[border-right-width:0] max-sm:ms-[border-bottom-width:0] max-sm:ms-[border-left-width:0]',
	'ms-modal-sheet-panel':
		'max-sm:ms-w-full max-sm:ms-max-h-[85svh] max-sm:ms-pb-[env(safe-area-inset-bottom)]',
	'ms-modal-sheet-height-fixed': 'max-sm:ms-h-[85svh]',
	'ms-segmented-control-wide-label':
		'max-sm:[@media(forced-colors:none)]:ms-sr-only',
	'ms-modal-sheet-closed':
		'ms-opacity-0 ms-scale-enter ms-enter-offset-y max-sm:ms-scale-100 max-sm:motion-safe:ms-translate-y-full motion-reduce:ms-scale-100 motion-reduce:ms-translate-y-0',
	'ms-modal-max-height':
		'ms-modal-max-height-phone sm:ms-modal-max-height-wide',
	'ms-modal-backdrop-full':
		'ms-pt-[env(safe-area-inset-top)] ms-pr-[env(safe-area-inset-right)] ms-pb-[env(safe-area-inset-bottom)] ms-pl-[env(safe-area-inset-left)]',
	'ms-side-panel-pinned-inset-right':
		'ms-pr-[calc(var(--ms-dialog-border-width,var(--ms-border-width))_+_env(safe-area-inset-right))]',
	'ms-side-panel-pinned-inset-left':
		'ms-pl-[calc(var(--ms-dialog-border-width,var(--ms-border-width))_+_env(safe-area-inset-left))]',
	'ms-side-panel-raised-never': '!ms-z-10',
	'ms-side-panel-closed-never': 'motion-reduce:data-[state=closed]:ms-hidden',
	'ms-side-panel-collapsed-never': 'motion-safe:!ms-w-0',
	'ms-side-panel-transition-never':
		'ms-[transition-property:width] ms-duration-normal ms-ease-out motion-reduce:ms-transition-none',
	'ms-sidebar-overlay-width':
		'ms-sidebar-width ms-max-w-[calc(100%_-_var(--ms-spacing)*12)]',
	'ms-sidebar-transition':
		'ms-[transition-property:width,visibility] ms-duration-normal ms-ease-out motion-reduce:ms-transition-none',
	// A navigation menu is denser than a dialog: the paddings of the column, and a title the size of its entries.
	'ms-sidebar-overlay-header':
		'!ms-px-2.5 !ms-py-2 ms-border-b ms-border-border [&_h2]:ms-text-sm [&_h2]:ms-font-semibold',
	'ms-sidebar-overlay-body': '!ms-px-1.5 !ms-py-2',
	'ms-sidebar-overlay-footer':
		'!ms-px-1.5 !ms-pt-1.5 !ms-pb-2 !ms-border-border',
	// A counter sits on the corner of its icon once collapsed, so a `Badge` is drawn smaller there.
	'ms-sidebar-compact-badge':
		'[&_[data-ms-slot=badge]]:ms-h-3.5 [&_[data-ms-slot=badge]]:ms-min-w-3.5 [&_[data-ms-slot=badge]]:ms-px-0.25',
	// Two lines, hyphenated, then cut: the label of a `sm` rail entry.
	'ms-sidebar-fine-rail-label':
		'ms-line-clamp-2 ms-max-w-full ms-self-stretch ms-hyphens-auto ms-[overflow-wrap:anywhere] ms-[hyphenate-limit-chars:10] ms-text-[length:calc(var(--ms-spacing)*2.75)] ms-leading-[calc(var(--ms-spacing)*3.25)]',
	// The first gradient scrolls with the entries and covers the shadow once the last one shows.
	'ms-sidebar-scroll-shadow':
		'ms-[background-image:linear-gradient(var(--ms-color-surface),var(--ms-color-surface)),linear-gradient(transparent,color-mix(in_oklab,var(--ms-color-backdrop)_27%,transparent))] ms-[background-position:bottom] ms-[background-size:100%_calc(var(--ms-spacing)*5),100%_calc(var(--ms-spacing)*3)] ms-[background-repeat:no-repeat] ms-[background-attachment:local,scroll]',
	'ms-tooltip-wrap': 'ms-w-max ms-max-w-60 ms-[overflow-wrap:anywhere]',
	'ms-sidebar-inset-left': 'ms-pr-[var(--ms-border-width)]',
	'ms-sidebar-inset-right': 'ms-pl-[var(--ms-border-width)]',
	...buildSidebarShortcuts('md'),
	...buildSidebarShortcuts('lg'),
	...buildSidebarShortcuts('xl'),
	...buildAppBarStackShortcuts('md'),
	...buildAppBarStackShortcuts('lg'),
	...buildAppBarStackShortcuts('xl'),
	...buildSidePanelShortcuts('lg'),
	...buildSidePanelShortcuts('xl'),
};
