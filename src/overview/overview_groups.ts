import { composeStory } from '@storybook/react-vite';

import * as BottomSheetStories from '#components/bottom_sheet/bottom_sheet.stories';
import * as ContextMenuStories from '#components/context_menu/context_menu.stories';
import * as DrawerStories from '#components/drawer/drawer.stories';
import * as MenuStories from '#components/menu/menu.stories';
import * as ConfirmModalStories from '#components/modal/confirm_modal.stories';
import * as ModalStories from '#components/modal/modal.stories';
import * as NavRailStories from '#components/nav_rail/nav_rail.stories';
import * as PopoverStories from '#components/popover/popover.stories';
import * as SidePanelStories from '#components/side_panel/side_panel.stories';
import * as SidebarStories from '#components/sidebar/sidebar.stories';
import * as TabBarStories from '#components/tab_bar/tab_bar.stories';
import * as TabsStories from '#components/tabs/tabs.stories';
import * as ToasterStories from '#components/toast/toaster.stories';
import * as TooltipStories from '#components/tooltip/tooltip.stories';
import { OVERVIEW_BUTTON } from '#overview/overview_button';
import type { OverviewGroup } from '#overview/overview_entry';
import {
	OVERVIEW_ALERT,
	OVERVIEW_APP_BAR,
	OVERVIEW_AVATAR,
	OVERVIEW_BADGE,
	OVERVIEW_CARD,
	OVERVIEW_CHARACTER_COUNT,
	OVERVIEW_CHECKBOX,
	OVERVIEW_CHECKBOX_OPTIONS,
	OVERVIEW_CHIP,
	OVERVIEW_COMBOBOX,
	OVERVIEW_COPY_BUTTON,
	OVERVIEW_HIGHLIGHT,
	OVERVIEW_ICON_BUTTON,
	OVERVIEW_INPUT,
	OVERVIEW_KBD,
	OVERVIEW_MULTI_COMBOBOX,
	OVERVIEW_NOTICE,
	OVERVIEW_RADIO_OPTIONS,
	OVERVIEW_SEGMENTED_CONTROL,
	OVERVIEW_SELECT,
	OVERVIEW_SPINNER,
	OVERVIEW_SPLIT_BUTTON,
	OVERVIEW_SWITCH,
	OVERVIEW_TEXTAREA,
	OVERVIEW_THEME_TOGGLE,
	OVERVIEW_TOOLBAR,
} from '#overview/overview_ported';

const Tabs = composeStory(TabsStories.Default, TabsStories.default);
const Modal = composeStory(ModalStories.Default, ModalStories.default);
const ConfirmModal = composeStory(
	ConfirmModalStories.Default,
	ConfirmModalStories.default
);
const Drawer = composeStory(DrawerStories.Default, DrawerStories.default);
const Menu = composeStory(MenuStories.Default, MenuStories.default);
const ContextMenu = composeStory(
	ContextMenuStories.Default,
	ContextMenuStories.default
);
const Tooltip = composeStory(TooltipStories.Default, TooltipStories.default);
const NavRail = composeStory(NavRailStories.Default, NavRailStories.default);
const TabBar = composeStory(TabBarStories.Default, TabBarStories.default);
const Popover = composeStory(PopoverStories.Default, PopoverStories.default);
const Toaster = composeStory(ToasterStories.Default, ToasterStories.default);
const BottomSheet = composeStory(
	BottomSheetStories.Default,
	BottomSheetStories.default
);
const Sidebar = composeStory(SidebarStories.Default, SidebarStories.default);
const SidePanel = composeStory(
	SidePanelStories.OverviewCard,
	SidePanelStories.default
);

export const OVERVIEW_GROUPS: readonly OverviewGroup[] = [
	{
		label: 'Actions',
		entries: [
			{ name: 'Button', Story: OVERVIEW_BUTTON },
			{ name: 'IconButton', Story: OVERVIEW_ICON_BUTTON },
			{ name: 'SplitButton', Story: OVERVIEW_SPLIT_BUTTON },
			{ name: 'CopyButton', Story: OVERVIEW_COPY_BUTTON },
			{ name: 'ThemeToggle', Story: OVERVIEW_THEME_TOGGLE },
			{ name: 'Chip', Story: OVERVIEW_CHIP },
		],
	},
	{
		label: 'Forms',
		entries: [
			{ name: 'Input', Story: OVERVIEW_INPUT },
			{ name: 'Textarea', Story: OVERVIEW_TEXTAREA },
			{ name: 'CharacterCount', Story: OVERVIEW_CHARACTER_COUNT },
			{ name: 'Select', Story: OVERVIEW_SELECT },
			{ name: 'Combobox', Story: OVERVIEW_COMBOBOX },
			{ name: 'MultiCombobox', Story: OVERVIEW_MULTI_COMBOBOX },
			{ name: 'Checkbox', Story: OVERVIEW_CHECKBOX },
			{ name: 'CheckboxOptions', Story: OVERVIEW_CHECKBOX_OPTIONS },
			{ name: 'RadioOptions', Story: OVERVIEW_RADIO_OPTIONS },
			{ name: 'SegmentedControl', Story: OVERVIEW_SEGMENTED_CONTROL },
			{ name: 'Switch', Story: OVERVIEW_SWITCH },
		],
	},
	{
		label: 'Display',
		entries: [
			{ name: 'Alert', Story: OVERVIEW_ALERT },
			{ name: 'AppBar', Story: OVERVIEW_APP_BAR, isWide: true },
			{ name: 'Avatar', Story: OVERVIEW_AVATAR },
			{ name: 'Badge', Story: OVERVIEW_BADGE },
			{ name: 'Card', Story: OVERVIEW_CARD, isWide: true },
			{ name: 'Spinner', Story: OVERVIEW_SPINNER },
			{ name: 'Kbd', Story: OVERVIEW_KBD },
			{ name: 'Notice', Story: OVERVIEW_NOTICE, isWide: true },
			{ name: 'Highlight', Story: OVERVIEW_HIGHLIGHT },
			{ name: 'Tabs', Story: Tabs },
			{ name: 'NavRail', Story: NavRail },
			{ name: 'Sidebar', Story: Sidebar, isWide: true },
			{ name: 'TabBar', Story: TabBar, isWide: true },
			{ name: 'Toolbar', Story: OVERVIEW_TOOLBAR },
		],
	},
	{
		label: 'Overlays',
		entries: [
			{ name: 'Modal', Story: Modal },
			{ name: 'ConfirmModal', Story: ConfirmModal },
			{ name: 'Drawer', Story: Drawer },
			{ name: 'BottomSheet', Story: BottomSheet },
			{ name: 'SidePanel', Story: SidePanel },
			{ name: 'Popover', Story: Popover },
			{ name: 'Toaster', Story: Toaster },
			{ name: 'Menu', Story: Menu },
			{ name: 'ContextMenu', Story: ContextMenu },
			{ name: 'Tooltip', Story: Tooltip },
		],
	},
];
