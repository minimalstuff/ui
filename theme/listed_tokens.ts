import type { ListedToken, TokenKind } from '#theme/token_types.ts';

type ListedTokenDefinition = {
	readonly name: string;
	readonly kind: TokenKind;
	readonly component: string;
	readonly fallback?: string;
	readonly description: string;
};

const LISTED_TOKEN_DEFINITIONS: readonly ListedTokenDefinition[] = [
	{
		name: '--ms-toast-offset-top',
		kind: 'hook',
		component: 'Toaster',
		fallback: 'calc(var(--ms-spacing) * 4 + env(safe-area-inset-top))',
		description: 'Distance of top toasts from the viewport.',
	},
	{
		name: '--ms-toast-offset-bottom',
		kind: 'hook',
		component: 'Toaster',
		fallback: 'calc(var(--ms-spacing) * 4 + env(safe-area-inset-bottom))',
		description: 'Distance of bottom toasts from the viewport.',
	},
	{
		name: '--ms-sheet-height',
		kind: 'hook',
		component: 'BottomSheet',
		fallback: '85svh',
		description: 'Height of a bottom sheet.',
	},
	{
		name: '--ms-toast-timer-opacity',
		kind: 'hook',
		component: 'Toaster',
		fallback: '.4',
		description: 'Opacity of the timer bar of a toast.',
	},
	{
		name: '--ms-control-min-height',
		kind: 'hook',
		component: 'Button, IconButton, SplitButton, CopyButton and the fields',
		fallback: '0px',
		description: 'Minimum height of a control (touch target).',
	},
	{
		name: '--ms-dialog-bg',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'var(--ms-color-surface-overlay)',
		description: 'Background of a dialog panel.',
	},
	{
		name: '--ms-dialog-border-width',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: '0',
		description:
			'Border width of a dialog panel (var(--ms-border-width) for SidePanel, which already has one). A Drawer and a SidePanel draw it on the edge facing the page, a BottomSheet and a Modal sheet on the top edge only.',
	},
	{
		name: '--ms-dialog-border-color',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'var(--ms-color-border-overlay)',
		description:
			'Border colour of a dialog panel (var(--ms-color-border) for SidePanel).',
	},
	{
		name: '--ms-dialog-padding-x',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'calc(var(--ms-spacing) * 6)',
		description:
			'Horizontal padding of the title row and of the body of a dialog. The panel clips its overflow: keep about 4px free for the focus outline of what sits next to the edge.',
	},
	{
		name: '--ms-dialog-padding-top',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'calc(var(--ms-spacing) * 5)',
		description:
			'Top padding of the title row of a dialog; the body of a Modal without a title reads it too, and falls back to 6 steps there. The panel clips its overflow: keep about 4px free for the focus outline of what sits next to the edge.',
	},
	{
		name: '--ms-dialog-padding-bottom',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'calc(var(--ms-spacing) * 6)',
		description:
			'Bottom padding of the body of a dialog. The panel clips its overflow: keep about 4px free for the focus outline of what sits next to the edge.',
	},
	{
		name: '--ms-dialog-content-color',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'var(--ms-color-ink-subtle)',
		description: 'Text colour of the body of a dialog.',
	},
	{
		name: '--ms-dialog-footer-padding-x',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'calc(var(--ms-spacing) * 6)',
		description:
			'Horizontal padding of the footer of a dialog. The panel clips its overflow: keep about 4px free for the focus outline of what sits next to the edge.',
	},
	{
		name: '--ms-dialog-footer-padding-y',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'calc(var(--ms-spacing) * 4)',
		description:
			'Vertical padding of the footer of a dialog. The panel clips its overflow: keep about 4px free for the focus outline of what sits next to the edge.',
	},
	{
		name: '--ms-dialog-footer-border-color',
		kind: 'hook',
		component: 'Modal, ConfirmModal, Drawer, BottomSheet and SidePanel',
		fallback: 'var(--ms-color-border-overlay)',
		description: 'Colour of the line above the footer of a dialog.',
	},
	{
		name: '--ms-side-panel-width-sm',
		kind: 'hook',
		component: 'SidePanel',
		fallback: '22.5rem',
		description: 'Width of a `sm` side panel, never wider than its container.',
	},
	{
		name: '--ms-side-panel-width-md',
		kind: 'hook',
		component: 'SidePanel',
		fallback: '26.25rem',
		description: 'Width of a `md` side panel, never wider than its container.',
	},
	{
		name: '--ms-side-panel-width-lg',
		kind: 'hook',
		component: 'SidePanel',
		fallback: '32.5rem',
		description: 'Width of a `lg` side panel, never wider than its container.',
	},
	{
		name: '--ms-modal-width',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback: '100%',
		description:
			'Width of the dialog panel, up to the max width of its size. `fit-content` sizes it to its content. The size `full` ignores it.',
	},
	{
		name: '--ms-modal-max-width-sm',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback: 'var(--ms-container-md)',
		description:
			'Largest width of a Modal of size sm (one hook per size, so a single value on :root cannot flatten them). Never wider than the viewport. The size `full` ignores it.',
	},
	{
		name: '--ms-modal-max-width-md',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback: 'var(--ms-container-lg)',
		description:
			'Largest width of a Modal of size md (one hook per size, so a single value on :root cannot flatten them). Never wider than the viewport. The size `full` ignores it.',
	},
	{
		name: '--ms-modal-max-width-lg',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback: 'var(--ms-container-2xl)',
		description:
			'Largest width of a Modal of size lg (one hook per size, so a single value on :root cannot flatten them). Never wider than the viewport. The size `full` ignores it.',
	},
	{
		name: '--ms-modal-max-width-xl',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback: 'var(--ms-container-4xl)',
		description:
			'Largest width of a Modal of size xl (one hook per size, so a single value on :root cannot flatten them). Never wider than the viewport. The size `full` ignores it.',
	},
	{
		name: '--ms-modal-max-height',
		kind: 'hook',
		component: 'Modal and ConfirmModal',
		fallback:
			'calc(100vh - calc(var(--ms-spacing) * 16) - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
		description:
			'Largest height of the dialog panel. Without it, the viewport minus 16 steps and the safe areas below the sm breakpoint, minus 40 steps from it. The size `full` ignores it.',
	},
	{
		name: '--ms-floating-bg',
		kind: 'hook',
		component:
			'Menu, ContextMenu, Popover, Combobox, MultiCombobox and Toaster',
		fallback: 'var(--ms-color-surface-overlay)',
		description:
			'Background of a menu, a popover and a list. A toast paints its tone fill over it, so only the translucent fills of dark mode let it through.',
	},
	{
		name: '--ms-floating-border-color',
		kind: 'hook',
		component: 'Menu, ContextMenu, Popover, Combobox and MultiCombobox',
		fallback: 'var(--ms-color-border-overlay)',
		description:
			'Border colour of a menu, a popover and a list, and of the lines inside them. A toast keeps the border colour of its tone: theme it with the --ms-color-<tone>-border tokens.',
	},
	{
		name: '--ms-card-bg',
		kind: 'hook',
		component: 'Card',
		fallback: 'var(--ms-color-surface)',
		description: 'Background of a card.',
	},
	{
		name: '--ms-card-border-color',
		kind: 'hook',
		component: 'Card',
		fallback: 'var(--ms-color-border)',
		description: 'Border colour of a card.',
	},
	{
		name: '--ms-card-backdrop-filter',
		kind: 'hook',
		component: 'Card',
		fallback: 'none',
		description:
			'Backdrop filter of a card, a whole value such as blur(12px). Any value but none makes the card the containing block of its position: fixed descendants.',
	},
	{
		name: '--ms-notice-color',
		kind: 'hook',
		component: 'Notice',
		fallback: 'var(--ms-color-info-ink)',
		description:
			'Colour of the icon and the outline of a notice, in place of the ink of its tone (var(--ms-color-<tone>-ink)). Set it on a notice or a class to give it any colour; on :root it replaces every tone.',
	},
	{
		name: '--ms-notice-border-color',
		kind: 'hook',
		component: 'Notice',
		fallback:
			'color-mix(in oklab, var(--ms-notice-color, var(--ms-color-info-ink)) 45%, transparent)',
		description:
			'Border colour of a notice: its colour at 45 % by default, with the ink of its tone.',
	},
	{
		name: '--ms-notice-bg',
		kind: 'hook',
		component: 'Notice',
		fallback: 'var(--ms-color-surface)',
		description: 'Background of a notice.',
	},
	{
		name: '--ms-notice-backdrop-filter',
		kind: 'hook',
		component: 'Notice',
		fallback: 'none',
		description:
			'Backdrop filter of a notice, a whole value such as blur(14px). Any value but none makes the notice the containing block of its position: fixed descendants.',
	},
	{
		name: '--ms-badge-bg',
		kind: 'hook',
		component: 'Badge',
		fallback: 'var(--ms-color-primary-soft)',
		description:
			'Background of a badge, in place of the one of its color and variant (shown: subtle primary). Set it on a badge or a class; on :root it replaces every combination.',
	},
	{
		name: '--ms-badge-color',
		kind: 'hook',
		component: 'Badge',
		fallback: 'var(--ms-color-primary-ink)',
		description:
			'Text colour of a badge, in place of the one of its color and variant (shown: subtle primary).',
	},
	{
		name: '--ms-badge-border-color',
		kind: 'hook',
		component: 'Badge',
		fallback: 'transparent',
		description:
			'Border colour of a badge, in place of the one of its variant (transparent, except outline which draws the border of its color).',
	},
	{
		name: '--ms-tabs-active-color',
		kind: 'hook',
		component: 'Tabs',
		fallback: 'var(--ms-color-ink)',
		description: 'Text and icon colour of the active tab, in both variants.',
	},
	{
		name: '--ms-tabs-idle-color',
		kind: 'hook',
		component: 'Tabs',
		fallback: 'var(--ms-color-ink-subtle)',
		description:
			'Colour of the inactive tabs; a hovered tab keeps var(--ms-color-ink).',
	},
	{
		name: '--ms-tabs-indicator-color',
		kind: 'hook',
		component: 'Tabs',
		fallback: 'var(--ms-color-selected)',
		description:
			'Colour of the underline of the line variant. The surface of the segmented variant does not read it.',
	},
	{
		name: '--ms-tabs-min-height',
		kind: 'hook',
		component: 'Tabs',
		fallback: '0px',
		description:
			'Minimum height of a tab; the larger of it and --ms-control-min-height wins.',
	},
	{
		name: '--ms-sidebar-width',
		kind: 'hook',
		component: 'Sidebar',
		fallback: '16rem',
		description:
			'Width of the sidebar column, and the widest its small screen drawer gets.',
	},
	{
		name: '--ms-sidebar-icons-width',
		kind: 'hook',
		component: 'Sidebar',
		fallback: 'calc(var(--ms-spacing) * 13)',
		description:
			'Width of a sidebar column collapsed to icons. The safe area of its edge is added to it.',
	},
	{
		name: '--ms-nav-rail-width',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'calc(var(--ms-spacing) * 22)',
		description:
			'Width of the navigation rail. A left safe area wider than its padding is added to it.',
	},
	{
		name: '--ms-nav-rail-bg',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'var(--ms-color-surface-overlay)',
		description: 'Background of the navigation rail.',
	},
	{
		name: '--ms-nav-rail-backdrop-filter',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'none',
		description:
			'Backdrop filter of the navigation rail, a whole value such as blur(12px). Any value but none makes the rail the containing block of its position: fixed descendants.',
	},
	{
		name: '--ms-nav-rail-border-color',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'var(--ms-color-border)',
		description:
			'Colour of the border on the inline end of the navigation rail.',
	},
	{
		name: '--ms-nav-rail-active-color',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'var(--ms-color-selected-ink)',
		description:
			'Label and icon colour of the current link or expanded button.',
	},
	{
		name: '--ms-nav-rail-active-pill-bg',
		kind: 'hook',
		component: 'NavRail',
		fallback: 'var(--ms-color-selected-soft)',
		description: 'Pill fill of the current link or expanded button.',
	},
	{
		name: '--ms-tab-bar-bg',
		kind: 'hook',
		component: 'TabBar',
		fallback: 'var(--ms-color-surface-overlay)',
		description: 'Background of the tab bar.',
	},
	{
		name: '--ms-tab-bar-backdrop-filter',
		kind: 'hook',
		component: 'TabBar',
		fallback: 'none',
		description:
			'Backdrop filter of the tab bar, a whole value such as blur(12px). Any value but none makes the bar the containing block of its position: fixed descendants.',
	},
	{
		name: '--ms-tab-bar-border-color',
		kind: 'hook',
		component: 'TabBar',
		fallback: 'var(--ms-color-border)',
		description: 'Colour of the top border of the tab bar.',
	},
	{
		name: '--ms-tab-bar-active-color',
		kind: 'hook',
		component: 'TabBar',
		fallback: 'var(--ms-color-selected-ink)',
		description:
			'Label and icon colour of the current link or expanded button.',
	},
	{
		name: '--ms-tab-bar-active-pill-bg',
		kind: 'hook',
		component: 'TabBar',
		fallback: 'var(--ms-color-selected-soft)',
		description: 'Pill fill of the current link or expanded button.',
	},
	{
		name: '--ms-kbd-bg',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-color-neutral-soft)',
		description: 'Background of a key.',
	},
	{
		name: '--ms-kbd-color',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-color-ink-muted)',
		description: 'Text colour of a key.',
	},
	{
		name: '--ms-kbd-border-color',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-color-border)',
		description: 'Border colour of a key.',
	},
	{
		name: '--ms-kbd-border-width',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-border-width)',
		description: 'Border width of a key.',
	},
	{
		name: '--ms-kbd-font-size',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-font-size-xs)',
		description:
			'Font size of a key, whatever its size prop (unset, the size prop decides: xs and sm read --ms-font-size-xs, md --ms-font-size-sm, lg --ms-font-size-base).',
	},
	{
		name: '--ms-kbd-font-weight',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-font-weight-semibold)',
		description: 'Font weight of a key.',
	},
	{
		name: '--ms-kbd-radius',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-radius-selector)',
		description: 'Corner radius of a key when its radius prop is absent.',
	},
	{
		name: '--ms-kbd-text-transform',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'uppercase',
		description: 'Text transform of a key; none keeps the case of the label.',
	},
	{
		name: '--ms-kbd-font-family',
		kind: 'hook',
		component: 'Kbd',
		fallback: 'var(--ms-reset-mono-font-family)',
		description:
			'Font family of a key: the monospace font of the reset unless set.',
	},
	{
		name: '--ms-button-font-weight',
		kind: 'hook',
		component:
			'Button, IconButton, SplitButton, CopyButton and the buttons of ConfirmModal and Toaster',
		fallback: 'var(--ms-font-weight-medium)',
		description: 'Font weight of a button.',
	},
	{
		name: '--ms-theme-toggle-light-color',
		kind: 'hook',
		component: 'ThemeToggle',
		fallback: 'var(--ms-color-warning-ink)',
		description: 'Colour of the icon of a ThemeToggle in light mode.',
	},
	{
		name: '--ms-theme-toggle-dark-color',
		kind: 'hook',
		component: 'ThemeToggle',
		fallback: 'var(--ms-color-ink-muted)',
		description: 'Colour of the icon of a ThemeToggle in dark mode.',
	},
	{
		name: '--ms-theme-toggle-system-color',
		kind: 'hook',
		component: 'ThemeToggle',
		fallback: 'var(--ms-color-primary-ink)',
		description: 'Colour of the icon of a ThemeToggle that follows the system.',
	},
	{
		name: '--ms-split-button-quiet-divider-opacity',
		kind: 'hook',
		component: 'SplitButton',
		fallback: '25%',
		description:
			'Share of the text colour kept by the divider between the two halves of a ghost or subtle SplitButton (the solid divider reads --ms-divider-opacity).',
	},
	{
		name: '--ms-keyboard-inset',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Height of the on-screen keyboard, set by the library.',
	},
	{
		name: '--ms-floating-max-height',
		kind: 'runtime',
		component: 'Menu, ContextMenu, Popover',
		description: 'Available height of a floating panel, set by the library.',
	},
	{
		name: '--ms-sheet-drag-height',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Height of a bottom sheet while dragged, set by the library.',
	},
	{
		name: '--ms-sheet-drag-offset',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Offset of a bottom sheet while dragged, set by the library.',
	},
	{
		name: '--ms-input-end-width',
		kind: 'runtime',
		component: 'Input',
		description:
			'Width of the end content of an Input, measured and set by the library on the field frame so the text never runs under it.',
	},
	{
		name: '--ms-scrollbar-compensation',
		kind: 'runtime',
		component: 'Modal, Drawer, BottomSheet',
		description:
			'Width of the page scrollbar freed while a dialog locks the scroll, set on <html> by the library so fixed, right-anchored elements can offset themselves.',
	},
];

export const LISTED_TOKENS: readonly ListedToken[] =
	LISTED_TOKEN_DEFINITIONS.map((definition): ListedToken => ({
		type: 'listed',
		family: 'component',
		...definition,
	}));
