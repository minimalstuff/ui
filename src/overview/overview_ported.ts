import type { ComponentType } from 'react';

import {
	OverviewAlert,
	OverviewAppBar,
	OverviewAvatar,
	OverviewBadge,
	OverviewCard,
	OverviewCharacterCount,
	OverviewCheckbox,
	OverviewCheckboxOptions,
	OverviewChip,
	OverviewBottomSheet,
	OverviewCombobox,
	OverviewConfirmModal,
	OverviewContextMenu,
	OverviewDrawer,
	OverviewCopyButton,
	OverviewHighlight,
	OverviewIconButton,
	OverviewInput,
	OverviewKbd,
	OverviewMenu,
	OverviewModal,
	OverviewNavRail,
	OverviewSidebar,
	OverviewSidePanel,
	OverviewTabBar,
	OverviewTabs,
	OverviewMultiCombobox,
	OverviewNotice,
	OverviewPopover,
	OverviewRadioOptions,
	OverviewSegmentedControl,
	OverviewSelect,
	OverviewSpinner,
	OverviewSplitButton,
	OverviewSwitch,
	OverviewTextarea,
	OverviewThemeToggle,
	OverviewToaster,
	OverviewToolbar,
	OverviewTooltip,
} from '#overview/overview_cards';

function withId<TProps extends object>(
	Component: ComponentType<TProps>,
	id: string
) {
	return Object.assign(Component, { id });
}

/** The Overview cards of the components whose stories moved to the docs site: each renders the component itself, under the id its story had. */
export const OVERVIEW_ICON_BUTTON = withId(
	OverviewIconButton,
	'components-iconbutton--default'
);
export const OVERVIEW_SPLIT_BUTTON = withId(
	OverviewSplitButton,
	'components-splitbutton--default'
);
export const OVERVIEW_COPY_BUTTON = withId(
	OverviewCopyButton,
	'components-copybutton--custom-control'
);
export const OVERVIEW_THEME_TOGGLE = withId(
	OverviewThemeToggle,
	'components-themetoggle--default'
);
export const OVERVIEW_CHIP = withId(OverviewChip, 'components-chip--default');
export const OVERVIEW_SPINNER = withId(
	OverviewSpinner,
	'components-spinner--default'
);
export const OVERVIEW_APP_BAR = withId(
	OverviewAppBar,
	'components-appbar--default'
);
export const OVERVIEW_AVATAR = withId(
	OverviewAvatar,
	'components-avatar--default'
);
export const OVERVIEW_BADGE = withId(
	OverviewBadge,
	'components-badge--default'
);
export const OVERVIEW_CARD = withId(OverviewCard, 'components-card--default');
export const OVERVIEW_KBD = withId(OverviewKbd, 'components-kbd--default');
export const OVERVIEW_HIGHLIGHT = withId(
	OverviewHighlight,
	'components-highlight--default'
);
export const OVERVIEW_TOOLBAR = withId(
	OverviewToolbar,
	'components-toolbar--default'
);
export const OVERVIEW_ALERT = withId(
	OverviewAlert,
	'components-alert--default'
);
export const OVERVIEW_NOTICE = withId(
	OverviewNotice,
	'components-notice--default'
);
export const OVERVIEW_INPUT = withId(
	OverviewInput,
	'components-input--default'
);
export const OVERVIEW_TEXTAREA = withId(
	OverviewTextarea,
	'components-textarea--default'
);
export const OVERVIEW_CHARACTER_COUNT = withId(
	OverviewCharacterCount,
	'components-charactercount--default'
);
export const OVERVIEW_SELECT = withId(
	OverviewSelect,
	'components-select--default'
);
export const OVERVIEW_COMBOBOX = withId(
	OverviewCombobox,
	'components-combobox--default'
);
export const OVERVIEW_MULTI_COMBOBOX = withId(
	OverviewMultiCombobox,
	'components-multicombobox--default'
);
export const OVERVIEW_CHECKBOX = withId(
	OverviewCheckbox,
	'components-checkbox--default'
);
export const OVERVIEW_CHECKBOX_OPTIONS = withId(
	OverviewCheckboxOptions,
	'components-checkboxoptions--string-options'
);
export const OVERVIEW_RADIO_OPTIONS = withId(
	OverviewRadioOptions,
	'components-radiooptions--string-options'
);
export const OVERVIEW_SEGMENTED_CONTROL = withId(
	OverviewSegmentedControl,
	'components-segmentedcontrol--default'
);
export const OVERVIEW_SWITCH = withId(
	OverviewSwitch,
	'components-switch--default'
);
export const OVERVIEW_MENU = withId(OverviewMenu, 'components-menu--default');
export const OVERVIEW_CONTEXT_MENU = withId(
	OverviewContextMenu,
	'components-contextmenu--default'
);
export const OVERVIEW_TABS = withId(OverviewTabs, 'components-tabs--default');
export const OVERVIEW_NAV_RAIL = withId(
	OverviewNavRail,
	'components-navrail--default'
);
export const OVERVIEW_TAB_BAR = withId(
	OverviewTabBar,
	'components-tabbar--default'
);
export const OVERVIEW_SIDEBAR = withId(
	OverviewSidebar,
	'components-sidebar--default'
);
export const OVERVIEW_MODAL = withId(
	OverviewModal,
	'components-modal--default'
);
export const OVERVIEW_CONFIRM_MODAL = withId(
	OverviewConfirmModal,
	'components-confirmmodal--default'
);
export const OVERVIEW_POPOVER = withId(
	OverviewPopover,
	'components-popover--default'
);
export const OVERVIEW_TOOLTIP = withId(
	OverviewTooltip,
	'components-tooltip--default'
);
export const OVERVIEW_DRAWER = withId(
	OverviewDrawer,
	'components-drawer--default'
);
export const OVERVIEW_BOTTOM_SHEET = withId(
	OverviewBottomSheet,
	'components-bottomsheet--default'
);
export const OVERVIEW_SIDE_PANEL = withId(
	OverviewSidePanel,
	'components-sidepanel--default'
);
export const OVERVIEW_TOASTER = withId(
	OverviewToaster,
	'components-toaster--default'
);
