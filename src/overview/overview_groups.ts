import { composeStory } from '@storybook/react-vite';

import * as BottomSheetStories from '#components/bottom_sheet/bottom_sheet.stories';
import * as CharacterCountStories from '#components/character_count/character_count.stories';
import * as CheckboxStories from '#components/checkbox/checkbox.stories';
import * as CheckboxOptionsStories from '#components/checkbox_options/checkbox_options.stories';
import * as ComboboxStories from '#components/combobox/combobox.stories';
import * as ContextMenuStories from '#components/context_menu/context_menu.stories';
import * as DrawerStories from '#components/drawer/drawer.stories';
import * as InputStories from '#components/input/input.stories';
import * as MenuStories from '#components/menu/menu.stories';
import * as ConfirmModalStories from '#components/modal/confirm_modal.stories';
import * as ModalStories from '#components/modal/modal.stories';
import * as MultiComboboxStories from '#components/multi_combobox/multi_combobox.stories';
import * as NavRailStories from '#components/nav_rail/nav_rail.stories';
import * as PopoverStories from '#components/popover/popover.stories';
import * as RadioOptionsStories from '#components/radio_options/radio_options.stories';
import * as SegmentedControlStories from '#components/segmented_control/segmented_control.stories';
import * as SelectStories from '#components/select/select.stories';
import * as SidePanelStories from '#components/side_panel/side_panel.stories';
import * as SidebarStories from '#components/sidebar/sidebar.stories';
import * as SwitchStories from '#components/switch/switch.stories';
import * as TabBarStories from '#components/tab_bar/tab_bar.stories';
import * as TabsStories from '#components/tabs/tabs.stories';
import * as TextareaStories from '#components/textarea/textarea.stories';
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
	OVERVIEW_CHIP,
	OVERVIEW_COPY_BUTTON,
	OVERVIEW_HIGHLIGHT,
	OVERVIEW_ICON_BUTTON,
	OVERVIEW_KBD,
	OVERVIEW_NOTICE,
	OVERVIEW_SPINNER,
	OVERVIEW_SPLIT_BUTTON,
	OVERVIEW_THEME_TOGGLE,
	OVERVIEW_TOOLBAR,
} from '#overview/overview_ported';

const Input = composeStory(InputStories.Default, InputStories.default);
const Textarea = composeStory(TextareaStories.Default, TextareaStories.default);
const CharacterCount = composeStory(
	CharacterCountStories.Default,
	CharacterCountStories.default
);
const Select = composeStory(SelectStories.Default, SelectStories.default);
const Combobox = composeStory(ComboboxStories.Default, ComboboxStories.default);
const MultiCombobox = composeStory(
	MultiComboboxStories.Default,
	MultiComboboxStories.default
);
const Checkbox = composeStory(CheckboxStories.Default, CheckboxStories.default);
const CheckboxOptions = composeStory(
	CheckboxOptionsStories.StringOptions,
	CheckboxOptionsStories.default
);
const RadioOptions = composeStory(
	RadioOptionsStories.StringOptions,
	RadioOptionsStories.default
);
const Switch = composeStory(SwitchStories.Default, SwitchStories.default);
const SegmentedControl = composeStory(
	SegmentedControlStories.Default,
	SegmentedControlStories.default
);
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
			{ name: 'Input', Story: Input },
			{ name: 'Textarea', Story: Textarea },
			{ name: 'CharacterCount', Story: CharacterCount },
			{ name: 'Select', Story: Select },
			{ name: 'Combobox', Story: Combobox },
			{ name: 'MultiCombobox', Story: MultiCombobox },
			{ name: 'Checkbox', Story: Checkbox },
			{ name: 'CheckboxOptions', Story: CheckboxOptions },
			{ name: 'RadioOptions', Story: RadioOptions },
			{ name: 'SegmentedControl', Story: SegmentedControl },
			{ name: 'Switch', Story: Switch },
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
