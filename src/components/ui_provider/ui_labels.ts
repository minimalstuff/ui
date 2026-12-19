import { createContext } from 'react';

import { type Theme } from '#types/theme';

export interface UILabels {
	/** Accessible name of the modal close button. */
	close: string;
	/** Accessible name of the `BottomSheet` button that expands it to full screen. Optional: the English "Full screen" is used when omitted. */
	enterFullScreen?: string;
	/** Accessible name of the `BottomSheet` button that collapses it back. Optional: the English "Exit full screen" is used when omitted. */
	exitFullScreen?: string;
	/** Confirm button of `ConfirmModal`. */
	confirm: string;
	/** Cancel button of `ConfirmModal`. */
	cancel: string;
	/** Accessible name of the `SidePanel` collapse button. Optional: the English "Collapse panel" is used when omitted. */
	collapsePanel?: string;
	/** Accessible name of `SidebarToggle` while the sidebar is hidden. Optional: the English "Show navigation" is used when omitted. */
	showNavigation?: string;
	/** Accessible name of `SidebarToggle` while the sidebar is shown. Optional: the English "Hide navigation" is used when omitted. */
	hideNavigation?: string;
	/** Accessible name of `SidebarToggle` while the sidebar is collapsed to icons or to a rail. Optional: the English "Expand navigation" is used when omitted. */
	expandNavigation?: string;
	/** Accessible name of `SidebarToggle` while such a sidebar is expanded. Optional: the English "Collapse navigation" is used when omitted. */
	collapseNavigation?: string;
	/** Accessible name of the resize handle of `SidePanel`, `Drawer` and `Sidebar`. Optional: the English "Resize panel" is used when omitted. */
	resizePanel?: string;
	/** Tooltip of that handle. Optional: the English "Drag or click to resize" is used when omitted. */
	resizePanelHint?: string;
	/** Empty state of `Combobox` and `MultiCombobox`. */
	noResults: string;
	/** Accessible name of the button clearing a selection. */
	clearSelection: string;
	/** Placeholder and accessible name of the `MultiCombobox` search field. */
	search: string;
	/** Visible text of the `MultiCombobox` clear button. */
	clear: string;
	/** Screen-reader suffix of a required `CheckboxOptions` group. */
	required: string;
	/** Screen-reader announcement of `CopyButton` after a successful copy. */
	copied: string;
	/** Screen-reader text added to a `Button` while it is loading, and announced by `Spinner` without a visible label. */
	loading: string;
	/**
	 * Accessible name of the default `CopyButton` icon button. Optional so that
	 * existing complete label objects keep compiling: a translated label set
	 * must add it, otherwise the English "Copy" is used.
	 */
	copy?: string;
	/**
	 * Accessible name of the region holding the `ToastProvider` toasts. Optional
	 * like `copy`: the English "Notifications" is used when a label set omits it.
	 */
	notifications?: string;
	/** Accessible name of the close button of a toast. Optional: the English "Close notification" is used when omitted. */
	closeNotification?: string;
	/** Screen-reader announcement of `CharacterCount` near and at the limit. */
	charactersRemaining: (remainingCount: number) => string;
	/** Accessible name of `ThemeToggle`: the action of the button, which switches to the next theme. */
	switchTheme: (nextTheme: Theme) => string;
	/** `MultiCombobox` badge summarising the values that do not fit. */
	overflowCount: (hiddenCount: number) => string;
	/** `MultiCombobox` summary of the number of selected values. */
	selectedCount: (selectedCount: number) => string;
	/** `MultiCombobox` hint shown when the selection limit is reached. */
	maxSelectedHint: (maxSelectedValues: number) => string;
}

export const DEFAULT_ENTER_FULL_SCREEN_LABEL = 'Full screen';
export const DEFAULT_EXIT_FULL_SCREEN_LABEL = 'Exit full screen';
export const DEFAULT_COLLAPSE_PANEL_LABEL = 'Collapse panel';
export const DEFAULT_SHOW_NAVIGATION_LABEL = 'Show navigation';
export const DEFAULT_HIDE_NAVIGATION_LABEL = 'Hide navigation';
export const DEFAULT_EXPAND_NAVIGATION_LABEL = 'Expand navigation';
export const DEFAULT_COLLAPSE_NAVIGATION_LABEL = 'Collapse navigation';
export const DEFAULT_RESIZE_PANEL_LABEL = 'Resize panel';
export const DEFAULT_RESIZE_PANEL_HINT_LABEL = 'Drag or click to resize';
export const DEFAULT_COPY_LABEL = 'Copy';
export const DEFAULT_NOTIFICATIONS_LABEL = 'Notifications';
export const DEFAULT_CLOSE_NOTIFICATION_LABEL = 'Close notification';

export const DEFAULT_LABELS: UILabels = {
	close: 'Close',
	enterFullScreen: DEFAULT_ENTER_FULL_SCREEN_LABEL,
	exitFullScreen: DEFAULT_EXIT_FULL_SCREEN_LABEL,
	confirm: 'Confirm',
	cancel: 'Cancel',
	collapsePanel: DEFAULT_COLLAPSE_PANEL_LABEL,
	showNavigation: DEFAULT_SHOW_NAVIGATION_LABEL,
	hideNavigation: DEFAULT_HIDE_NAVIGATION_LABEL,
	expandNavigation: DEFAULT_EXPAND_NAVIGATION_LABEL,
	collapseNavigation: DEFAULT_COLLAPSE_NAVIGATION_LABEL,
	resizePanel: DEFAULT_RESIZE_PANEL_LABEL,
	resizePanelHint: DEFAULT_RESIZE_PANEL_HINT_LABEL,
	noResults: 'No results found',
	clearSelection: 'Clear selection',
	search: 'Search',
	clear: 'Clear',
	required: 'required',
	copied: 'Copied',
	loading: 'Loading',
	copy: DEFAULT_COPY_LABEL,
	notifications: DEFAULT_NOTIFICATIONS_LABEL,
	closeNotification: DEFAULT_CLOSE_NOTIFICATION_LABEL,
	charactersRemaining: (remainingCount) =>
		`${remainingCount} ${remainingCount === 1 ? 'character' : 'characters'} remaining`,
	switchTheme: (nextTheme) => `Switch to ${nextTheme} theme`,
	overflowCount: (hiddenCount) => `+${hiddenCount} more`,
	selectedCount: (selectedCount) => `${selectedCount} selected`,
	maxSelectedHint: (maxSelectedValues) =>
		`You can select up to ${maxSelectedValues} items`,
};

export const UILabelsContext = createContext<UILabels>(DEFAULT_LABELS);
