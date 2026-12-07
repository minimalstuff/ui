import { describe, expect, expectTypeOf, test } from 'vitest';

import { type AlertProps } from '#components/alert/alert';
import { type AppBarProps } from '#components/app_bar/app_bar';
import { type AvatarProps } from '#components/avatar/avatar';
import { type BadgeProps } from '#components/badge/badge';
import { type BottomSheetProps } from '#components/bottom_sheet/bottom_sheet';
import { type ButtonProps } from '#components/button/button_base';
import { type ButtonDefaults } from '#components/button/button_defaults';
import { type CardProps } from '#components/card/card';
import { type CharacterCountProps } from '#components/character_count/character_count';
import { type CheckboxProps } from '#components/checkbox/checkbox';
import { type CheckboxOptionsProps } from '#components/checkbox_options/checkbox_options';
import { type ChipProps } from '#components/chip/chip';
import { type ComboboxProps } from '#components/combobox/combobox';
import { type ContextMenuProps } from '#components/context_menu/context_menu';
import { type CopyButtonProps } from '#components/copy_button/copy_button';
import { type DrawerProps } from '#components/drawer/drawer';
import { type HighlightProps } from '#components/highlight/highlight';
import { type IconButtonProps } from '#components/icon_button/icon_button';
import { type InputProps } from '#components/input/input';
import { type KbdProps } from '#components/kbd/kbd';
import { type MenuProps } from '#components/menu/menu';
import { type MenuGroupProps } from '#components/menu_group/menu_group';
import { type MenuSeparatorProps } from '#components/menu_separator/menu_separator';
import { type ConfirmModalProps } from '#components/modal/confirm_modal';
import { type ModalProps } from '#components/modal/modal';
import { type MultiComboboxProps } from '#components/multi_combobox/multi_combobox';
import { type NavRailProps } from '#components/nav_rail/nav_rail';
import { type NavRailButtonProps } from '#components/nav_rail/nav_rail_button';
import { type NavRailLinkProps } from '#components/nav_rail/nav_rail_link';
import { type NavRailMenuProps } from '#components/nav_rail/nav_rail_menu';
import { type NoticeProps } from '#components/notice/notice';
import { type PopoverProps } from '#components/popover/popover';
import { type RadioOptionsProps } from '#components/radio_options/radio_options';
import { type SegmentedControlProps } from '#components/segmented_control/segmented_control';
import { type SelectProps } from '#components/select/select';
import { type SidePanelProps } from '#components/side_panel/side_panel';
import { type SpinnerProps } from '#components/spinner/spinner';
import { type SplitButtonProps } from '#components/split_button/split_button';
import { type SwitchProps } from '#components/switch/switch';
import { type TabBarProps } from '#components/tab_bar/tab_bar';
import { type TabBarButtonProps } from '#components/tab_bar/tab_bar_button';
import { type TabBarLinkProps } from '#components/tab_bar/tab_bar_link';
import { type TabsProps } from '#components/tabs/tabs';
import { type TextareaProps } from '#components/textarea/textarea';
import { type ThemeToggleProps } from '#components/theme_toggle/theme_toggle';
import { type ToasterProps } from '#components/toast/toaster';
import { type ToolbarProps } from '#components/toolbar/toolbar';
import { type TooltipProps } from '#components/tooltip/tooltip';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

describe('UIComponentDefaults', () => {
	test('should accept an object declared with as const satisfies', () => {
		const COMPONENT_DEFAULTS = {
			Button: { size: 'sm', className: 'rounded-full', fullWidth: true },
		} as const satisfies UIComponentDefaults;

		expect(COMPONENT_DEFAULTS.Button.size).toBe('sm');
	});

	test('should accept the unstyled branch of a style union', () => {
		const COMPONENT_DEFAULTS = {
			Button: { unstyled: true, size: 'lg' },
		} as const satisfies UIComponentDefaults;

		expect(COMPONENT_DEFAULTS.Button.unstyled).toBe(true);
	});

	test('should reject a prop that is not an appearance or layout prop', () => {
		const withForbiddenProps: UIComponentDefaults[] = [
			{
				Button: {
					// @ts-expect-error a handler is not a default
					onClick: () => undefined,
				},
			},
			{
				Button: {
					// @ts-expect-error content is not a default
					children: 'Save',
				},
			},
			{
				Button: {
					// @ts-expect-error ARIA is not a default
					'aria-label': 'Save',
				},
			},
			{
				Button: {
					// @ts-expect-error identity is not a default
					id: 'save',
				},
			},
		];

		expect(withForbiddenProps).toHaveLength(4);
	});

	test('should reject style props next to unstyled true', () => {
		const mixed: UIComponentDefaults = {
			Button: {
				unstyled: true,
				// @ts-expect-error unstyled excludes variant
				variant: 'outline',
			},
		};

		expect(mixed).toBeDefined();
	});

	test('should reject a component that does not exist', () => {
		const unknown: UIComponentDefaults = {
			// @ts-expect-error not a component of the library
			Unknown: { size: 'sm' },
		};

		expect(unknown).toBeDefined();
	});

	test('should hold primitive values only in every entry', () => {
		type EntryValue = {
			[Name in keyof UIComponentDefaults]-?: NonNullable<
				UIComponentDefaults[Name]
			>[keyof NonNullable<UIComponentDefaults[Name]>];
		}[keyof UIComponentDefaults];

		expectTypeOf<EntryValue>().toExtend<
			string | number | boolean | undefined
		>();
	});

	test('should keep the props of every component assignable to its defaults', () => {
		expectTypeOf<ButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['Button']>
		>();
		expectTypeOf<ButtonProps>().toExtend<ButtonDefaults>();
		expectTypeOf<IconButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['IconButton']>
		>();
		expectTypeOf<SplitButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['SplitButton']>
		>();
		expectTypeOf<CopyButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['CopyButton']>
		>();
		expectTypeOf<ModalProps>().toExtend<
			NonNullable<UIComponentDefaults['Modal']>
		>();
		expectTypeOf<ConfirmModalProps>().toExtend<
			NonNullable<UIComponentDefaults['ConfirmModal']>
		>();
		expectTypeOf<TabsProps>().toExtend<
			NonNullable<UIComponentDefaults['Tabs']>
		>();
		expectTypeOf<InputProps>().toExtend<
			NonNullable<UIComponentDefaults['Input']>
		>();
		expectTypeOf<CardProps>().toExtend<
			NonNullable<UIComponentDefaults['Card']>
		>();
		expectTypeOf<CharacterCountProps>().toExtend<
			NonNullable<UIComponentDefaults['CharacterCount']>
		>();
		expectTypeOf<CheckboxProps>().toExtend<
			NonNullable<UIComponentDefaults['Checkbox']>
		>();
		expectTypeOf<CheckboxOptionsProps>().toExtend<
			NonNullable<UIComponentDefaults['CheckboxOptions']>
		>();
		expectTypeOf<ChipProps>().toExtend<
			NonNullable<UIComponentDefaults['Chip']>
		>();
		expectTypeOf<SegmentedControlProps>().toExtend<
			NonNullable<UIComponentDefaults['SegmentedControl']>
		>();
		expectTypeOf<ComboboxProps>().toExtend<
			NonNullable<UIComponentDefaults['Combobox']>
		>();
		expectTypeOf<MultiComboboxProps>().toExtend<
			NonNullable<UIComponentDefaults['MultiCombobox']>
		>();
		expectTypeOf<RadioOptionsProps>().toExtend<
			NonNullable<UIComponentDefaults['RadioOptions']>
		>();
		expectTypeOf<SelectProps>().toExtend<
			NonNullable<UIComponentDefaults['Select']>
		>();
		expectTypeOf<SwitchProps>().toExtend<
			NonNullable<UIComponentDefaults['Switch']>
		>();
		expectTypeOf<TextareaProps>().toExtend<
			NonNullable<UIComponentDefaults['Textarea']>
		>();
		expectTypeOf<MenuProps>().toExtend<
			NonNullable<UIComponentDefaults['Menu']>
		>();
		expectTypeOf<ContextMenuProps>().toExtend<
			NonNullable<UIComponentDefaults['ContextMenu']>
		>();
		expectTypeOf<PopoverProps>().toExtend<
			NonNullable<UIComponentDefaults['Popover']>
		>();
		expectTypeOf<MenuGroupProps>().toExtend<
			NonNullable<UIComponentDefaults['MenuGroup']>
		>();
		expectTypeOf<MenuSeparatorProps>().toExtend<
			NonNullable<UIComponentDefaults['MenuSeparator']>
		>();
		expectTypeOf<DrawerProps>().toExtend<
			NonNullable<UIComponentDefaults['Drawer']>
		>();
		expectTypeOf<BottomSheetProps>().toExtend<
			NonNullable<UIComponentDefaults['BottomSheet']>
		>();
		expectTypeOf<SidePanelProps>().toExtend<
			NonNullable<UIComponentDefaults['SidePanel']>
		>();
		expectTypeOf<ToolbarProps>().toExtend<
			NonNullable<UIComponentDefaults['Toolbar']>
		>();
		expectTypeOf<AppBarProps>().toExtend<
			NonNullable<UIComponentDefaults['AppBar']>
		>();
		expectTypeOf<NavRailProps>().toExtend<
			NonNullable<UIComponentDefaults['NavRail']>
		>();
		expectTypeOf<NavRailLinkProps>().toExtend<
			NonNullable<UIComponentDefaults['NavRailLink']>
		>();
		expectTypeOf<NavRailButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['NavRailButton']>
		>();
		expectTypeOf<NavRailMenuProps>().toExtend<
			NonNullable<UIComponentDefaults['NavRailMenu']>
		>();
		expectTypeOf<TabBarProps>().toExtend<
			NonNullable<UIComponentDefaults['TabBar']>
		>();
		expectTypeOf<TabBarLinkProps>().toExtend<
			NonNullable<UIComponentDefaults['TabBarLink']>
		>();
		expectTypeOf<TabBarButtonProps>().toExtend<
			NonNullable<UIComponentDefaults['TabBarButton']>
		>();
		expectTypeOf<ThemeToggleProps>().toExtend<
			NonNullable<UIComponentDefaults['ThemeToggle']>
		>();
		expectTypeOf<AlertProps>().toExtend<
			NonNullable<UIComponentDefaults['Alert']>
		>();
		expectTypeOf<NoticeProps>().toExtend<
			NonNullable<UIComponentDefaults['Notice']>
		>();
		expectTypeOf<AvatarProps>().toExtend<
			NonNullable<UIComponentDefaults['Avatar']>
		>();
		expectTypeOf<BadgeProps>().toExtend<
			NonNullable<UIComponentDefaults['Badge']>
		>();
		expectTypeOf<HighlightProps>().toExtend<
			NonNullable<UIComponentDefaults['Highlight']>
		>();
		expectTypeOf<KbdProps>().toExtend<
			NonNullable<UIComponentDefaults['Kbd']>
		>();
		expectTypeOf<SpinnerProps>().toExtend<
			NonNullable<UIComponentDefaults['Spinner']>
		>();
		expectTypeOf<ToasterProps>().toExtend<
			NonNullable<UIComponentDefaults['Toaster']>
		>();
		expectTypeOf<TooltipProps>().toExtend<
			NonNullable<UIComponentDefaults['Tooltip']>
		>();
	});

	test('should reject content, state and handlers of the other components', () => {
		const withForbiddenProps: UIComponentDefaults[] = [
			{
				Modal: {
					// @ts-expect-error content is not a default
					children: 'Body',
				},
			},
			{
				Modal: {
					// @ts-expect-error a label is not a default
					closeLabel: 'Close',
				},
			},
			{
				Tabs: {
					// @ts-expect-error the items are content
					items: [],
				},
			},
			{
				Tabs: {
					// @ts-expect-error controlled state is not a default
					value: 1,
				},
			},
			{
				Input: {
					// @ts-expect-error a value is not a default
					value: 'x',
				},
			},
			{
				Input: {
					// @ts-expect-error a label is content
					label: 'Name',
				},
			},
			{
				Card: {
					// @ts-expect-error a title is content
					title: 'Title',
				},
			},
			{
				Tooltip: {
					// @ts-expect-error tooltip content is not a default
					content: 'Tip',
				},
			},
			{
				SplitButton: {
					// @ts-expect-error a handler is not a default
					onClick: () => undefined,
				},
			},
			{
				CopyButton: {
					// @ts-expect-error the copied value is not a default
					value: 'x',
				},
			},
		];

		expect(withForbiddenProps).toHaveLength(10);
	});

	test('should keep rejecting unstyled next to style props on an instance', () => {
		const mixed: ButtonProps = {
			children: 'x',
			unstyled: true,
			// @ts-expect-error the public union still excludes the mix
			variant: 'outline',
		};
		const valid: ButtonProps = {
			children: 'x',
			unstyled: false,
			variant: 'outline',
		};

		expect([mixed, valid]).toHaveLength(2);
	});

	test('should only allow strings on the class props', () => {
		const numeric: UIComponentDefaults = {
			Button: {
				// @ts-expect-error a class prop is a string
				className: 3,
			},
		};

		expect(numeric).toBeDefined();
	});
});
