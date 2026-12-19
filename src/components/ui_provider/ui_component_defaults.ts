import { type AlertDefaults } from '#components/alert/alert_defaults';
import { type AppBarDefaults } from '#components/app_bar/app_bar_defaults';
import { type AvatarDefaults } from '#components/avatar/avatar_defaults';
import { type BadgeDefaults } from '#components/badge/badge_defaults';
import { type BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet_defaults';
import { type ButtonDefaults } from '#components/button/button_defaults';
import { type CardDefaults } from '#components/card/card_defaults';
import { type CharacterCountDefaults } from '#components/character_count/character_count_defaults';
import { type CheckboxDefaults } from '#components/checkbox/checkbox_defaults';
import { type CheckboxOptionsDefaults } from '#components/checkbox_options/checkbox_options_defaults';
import { type ChipDefaults } from '#components/chip/chip_defaults';
import { type ComboboxDefaults } from '#components/combobox/combobox_defaults';
import { type ContextMenuDefaults } from '#components/context_menu/context_menu_defaults';
import { type CopyButtonDefaults } from '#components/copy_button/copy_button_defaults';
import { type DrawerDefaults } from '#components/drawer/drawer_defaults';
import { type HighlightDefaults } from '#components/highlight/highlight_defaults';
import { type IconButtonDefaults } from '#components/icon_button/icon_button_defaults';
import { type InputDefaults } from '#components/input/input_defaults';
import { type KbdDefaults } from '#components/kbd/kbd_defaults';
import { type MenuDefaults } from '#components/menu/menu_defaults';
import { type MenuGroupDefaults } from '#components/menu_group/menu_group_defaults';
import { type MenuItemDefaults } from '#components/menu_item/menu_item_defaults';
import { type MenuSeparatorDefaults } from '#components/menu_separator/menu_separator_defaults';
import { type ConfirmModalDefaults } from '#components/modal/confirm_modal_defaults';
import { type ModalDefaults } from '#components/modal/modal_defaults';
import { type MultiComboboxDefaults } from '#components/multi_combobox/multi_combobox_defaults';
import { type NavRailButtonDefaults } from '#components/nav_rail/nav_rail_button_defaults';
import { type NavRailDefaults } from '#components/nav_rail/nav_rail_defaults';
import { type NavRailLinkDefaults } from '#components/nav_rail/nav_rail_link_defaults';
import { type NavRailMenuDefaults } from '#components/nav_rail/nav_rail_menu_defaults';
import { type NoticeDefaults } from '#components/notice/notice_defaults';
import { type PopoverDefaults } from '#components/popover/popover_defaults';
import { type RadioOptionsDefaults } from '#components/radio_options/radio_options_defaults';
import { type SegmentedControlDefaults } from '#components/segmented_control/segmented_control_defaults';
import { type SelectDefaults } from '#components/select/select_defaults';
import { type SidePanelDefaults } from '#components/side_panel/side_panel_defaults';
import { type SidebarDefaults } from '#components/sidebar/sidebar_defaults';
import { type SidebarToggleDefaults } from '#components/sidebar/sidebar_toggle_defaults';
import { type SpinnerDefaults } from '#components/spinner/spinner_defaults';
import { type SplitButtonDefaults } from '#components/split_button/split_button_defaults';
import { type SwitchDefaults } from '#components/switch/switch_defaults';
import { type TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button_defaults';
import { type TabBarDefaults } from '#components/tab_bar/tab_bar_defaults';
import { type TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';
import { type TabsDefaults } from '#components/tabs/tabs_defaults';
import { type TextareaDefaults } from '#components/textarea/textarea_defaults';
import { type ThemeToggleDefaults } from '#components/theme_toggle/theme_toggle_defaults';
import { type ToasterDefaults } from '#components/toast/toaster_defaults';
import { type ToolbarDefaults } from '#components/toolbar/toolbar_defaults';
import { type TooltipDefaults } from '#components/tooltip/tooltip_defaults';

/**
 * The defaults `UIProvider` applies per component, keyed by the exported name
 * of the component. Each entry lists the appearance and layout props of that
 * component (`ButtonDefaults`...) and nothing else: no content, state,
 * handler, identity, ARIA or label. Every value is a primitive (a string, a
 * number or a boolean): the provider compares entries one by one, so an object
 * or a function would make every render look like a change. Declare an object
 * with `as const satisfies UIComponentDefaults`.
 */
export type UIComponentDefaults = {
	Toaster?: ToasterDefaults;
	Spinner?: SpinnerDefaults;
	Kbd?: KbdDefaults;
	Highlight?: HighlightDefaults;
	Badge?: BadgeDefaults;
	Avatar?: AvatarDefaults;
	Alert?: AlertDefaults;
	Notice?: NoticeDefaults;
	ThemeToggle?: ThemeToggleDefaults;
	NavRail?: NavRailDefaults;
	NavRailLink?: NavRailLinkDefaults;
	NavRailButton?: NavRailButtonDefaults;
	NavRailMenu?: NavRailMenuDefaults;
	TabBarLink?: TabBarLinkDefaults;
	TabBarButton?: TabBarButtonDefaults;
	TabBar?: TabBarDefaults;
	AppBar?: AppBarDefaults;
	Toolbar?: ToolbarDefaults;
	Sidebar?: SidebarDefaults;
	SidebarToggle?: SidebarToggleDefaults;
	SidePanel?: SidePanelDefaults;
	BottomSheet?: BottomSheetDefaults;
	Drawer?: DrawerDefaults;
	Popover?: PopoverDefaults;
	MenuSeparator?: MenuSeparatorDefaults;
	MenuGroup?: MenuGroupDefaults;
	MenuItem?: MenuItemDefaults;
	ContextMenu?: ContextMenuDefaults;
	Menu?: MenuDefaults;
	MultiCombobox?: MultiComboboxDefaults;
	Combobox?: ComboboxDefaults;
	RadioOptions?: RadioOptionsDefaults;
	CheckboxOptions?: CheckboxOptionsDefaults;
	Switch?: SwitchDefaults;
	Checkbox?: CheckboxDefaults;
	SegmentedControl?: SegmentedControlDefaults;
	Select?: SelectDefaults;
	Textarea?: TextareaDefaults;
	CharacterCount?: CharacterCountDefaults;
	Button?: ButtonDefaults;
	Card?: CardDefaults;
	Chip?: ChipDefaults;
	ConfirmModal?: ConfirmModalDefaults;
	CopyButton?: CopyButtonDefaults;
	IconButton?: IconButtonDefaults;
	Input?: InputDefaults;
	Modal?: ModalDefaults;
	SplitButton?: SplitButtonDefaults;
	Tabs?: TabsDefaults;
	Tooltip?: TooltipDefaults;
};
