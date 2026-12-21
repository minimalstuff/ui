import { useState } from 'react';

import { Alert } from '#components/alert/alert';
import { AppBar } from '#components/app_bar/app_bar';
import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { BottomSheetTrigger } from '#components/bottom_sheet/bottom_sheet_trigger';
import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { CharacterCount } from '#components/character_count/character_count';
import { Checkbox } from '#components/checkbox/checkbox';
import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import { Chip } from '#components/chip/chip';
import { Combobox } from '#components/combobox/combobox';
import { ContextMenu } from '#components/context_menu/context_menu';
import { CopyButton } from '#components/copy_button/copy_button';
import { DrawerTrigger } from '#components/drawer/drawer_trigger';
import { Highlight } from '#components/highlight/highlight';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { Kbd } from '#components/kbd/kbd';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { DemoRail } from '#components/nav_rail/examples/demo_rail.example';
import { Notice } from '#components/notice/notice';
import { FiltersExample } from '#components/popover/examples/filters.example';
import { RadioOptions } from '#components/radio_options/radio_options';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { Select } from '#components/select/select';
import { SidePanel } from '#components/side_panel/side_panel';
import { IconsExample } from '#components/sidebar/examples/icons.example';
import { Spinner } from '#components/spinner/spinner';
import { SplitButton } from '#components/split_button/split_button';
import { Switch } from '#components/switch/switch';
import { ShortLabelsExample } from '#components/tab_bar/examples/short_labels.example';
import { Tabs } from '#components/tabs/tabs';
import { Textarea } from '#components/textarea/textarea';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { ToasterDemo } from '#components/toast/examples/toaster_demo.example';
import { Toolbar } from '#components/toolbar/toolbar';
import { Tooltip } from '#components/tooltip/tooltip';

const doNothing = () => undefined;

export function OverviewIconButton() {
	return <IconButton icon="i-mdi-close" aria-label="Close" />;
}

export function OverviewSplitButton() {
	return (
		<SplitButton
			startIcon="i-mdi-content-save-outline"
			menuLabel="More save options"
			onClick={doNothing}
			menu={
				<>
					<MenuItem icon="i-mdi-file-document-outline" onClick={doNothing}>
						Save as draft
					</MenuItem>
					<MenuItem icon="i-mdi-content-copy" onClick={doNothing}>
						Save a copy
					</MenuItem>
				</>
			}
		>
			Save
		</SplitButton>
	);
}

export function OverviewCopyButton() {
	return (
		<CopyButton value="npm install @minimalstuff/ui">
			{({ copied, copy }) => (
				<Button
					variant={copied ? 'outline' : 'solid'}
					color={copied ? 'success' : 'primary'}
					onClick={() => void copy()}
				>
					{copied ? 'Copied' : 'Copy'}
				</Button>
			)}
		</CopyButton>
	);
}

export function OverviewThemeToggle() {
	return <ThemeToggle />;
}

export function OverviewChip() {
	return <Chip pressed={false}>Action</Chip>;
}

export function OverviewSpinner() {
	return <Spinner />;
}

export function OverviewAppBar() {
	return (
		<AppBar
			start={
				<a href="/" className="font-medium hover:underline">
					Home
				</a>
			}
			title="Dashboard"
			end={<ThemeToggle size="sm" />}
		/>
	);
}

export function OverviewAvatar() {
	return <Avatar name="Sonny Dev" />;
}

export function OverviewBadge() {
	return <Badge>Badge</Badge>;
}

export function OverviewCard() {
	return (
		<div className="w-96">
			<Card>
				<p className="text-sm text-gray-700 dark:text-gray-300">
					sonny@example.com
				</p>
			</Card>
		</div>
	);
}

export function OverviewKbd() {
	return <Kbd>Ctrl</Kbd>;
}

export function OverviewHighlight() {
	return (
		<div className="text-gray-700 dark:text-gray-300">
			<Highlight
				text="The quick brown fox jumps over the lazy dog"
				ranges={[4, 9, 16, 19]}
			/>
		</div>
	);
}

export function OverviewToolbar() {
	return (
		<Toolbar aria-label="Formatting">
			<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
			<IconButton icon="i-mdi-format-italic" aria-label="Italic" />
			<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
		</Toolbar>
	);
}

export function OverviewAlert() {
	return (
		<div className="w-96 max-w-full">
			<Alert title="Heads up">Your changes are saved automatically.</Alert>
		</div>
	);
}

export function OverviewNotice() {
	return (
		<div className="w-[36rem] max-w-full">
			<Notice>3 suggestions are waiting for your review.</Notice>
		</div>
	);
}

const FRUIT_OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

const MULTI_FRUIT_OPTIONS = [
	...FRUIT_OPTIONS,
	{ value: 'grape', label: 'Grape' },
	{ value: 'mango', label: 'Mango' },
];

const VIEW_OPTIONS = [
	{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
	{ value: 'list', label: 'List', icon: 'ms-icon-search' },
	{ value: 'ticket', label: 'Ticket', icon: 'ms-icon-check' },
];

export function OverviewInput() {
	return (
		<div className="w-80">
			<Input aria-label="Name" placeholder="Placeholder" />
		</div>
	);
}

export function OverviewTextarea() {
	return (
		<div className="w-80">
			<Textarea aria-label="Message" placeholder="Enter your message..." />
		</div>
	);
}

export function OverviewCharacterCount() {
	return (
		<div className="w-50 text-right">
			<CharacterCount current={5} max={20} />
		</div>
	);
}

export function OverviewSelect() {
	return (
		<div className="w-80">
			<Select
				aria-label="Fruit"
				placeholder="Choose a fruit..."
				options={FRUIT_OPTIONS}
			/>
		</div>
	);
}

export function OverviewCombobox() {
	return (
		<div className="w-80">
			<Combobox
				aria-label="Fruit"
				options={FRUIT_OPTIONS}
				placeholder="Search a fruit..."
			/>
		</div>
	);
}

export function OverviewMultiCombobox() {
	return (
		<div className="w-80">
			<MultiCombobox
				aria-label="Fruits"
				options={MULTI_FRUIT_OPTIONS}
				placeholder="Select fruits..."
			/>
		</div>
	);
}

export function OverviewCheckbox() {
	return (
		<div className="w-80">
			<Checkbox aria-label="Accept terms and conditions" />
		</div>
	);
}

export function OverviewCheckboxOptions() {
	return (
		<div className="w-90">
			<CheckboxOptions
				label="Pick fruits"
				options={['Apple', 'Banana', 'Cherry']}
			/>
		</div>
	);
}

export function OverviewRadioOptions() {
	return (
		<div className="w-90">
			<RadioOptions
				label="Pick a fruit"
				options={['Apple', 'Banana', 'Cherry']}
			/>
		</div>
	);
}

export function OverviewSegmentedControl() {
	const [value, setValue] = useState('cover');

	return (
		<SegmentedControl
			legend="View"
			options={VIEW_OPTIONS}
			value={value}
			onChange={setValue}
		/>
	);
}

export function OverviewSwitch() {
	return (
		<div className="w-80">
			<Switch aria-label="Enable notifications" />
		</div>
	);
}

export function OverviewMenu() {
	return (
		<Menu
			trigger={
				<IconButton icon="i-mdi-dots-vertical" aria-label="Options" size="sm" />
			}
		>
			<MenuItem icon="i-mdi-arrow-up" onClick={doNothing}>
				Move up
			</MenuItem>
			<MenuItem icon="i-mdi-arrow-down" onClick={doNothing}>
				Move down
			</MenuItem>
			<MenuSeparator />
			<MenuItem icon="i-mdi-delete" danger onClick={doNothing}>
				Delete
			</MenuItem>
		</Menu>
	);
}

export function OverviewContextMenu() {
	return (
		<ContextMenu
			aria-label="File actions"
			items={
				<>
					<MenuItem icon="i-mdi-pencil" onClick={doNothing}>
						Edit
					</MenuItem>
					<MenuItem icon="i-mdi-content-copy" onClick={doNothing}>
						Duplicate
					</MenuItem>
					<MenuItem icon="i-mdi-delete" danger onClick={doNothing}>
						Delete
					</MenuItem>
				</>
			}
		>
			<section
				// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the card needs a keyboard-focusable target to exercise the context menu key
				tabIndex={0}
				aria-label="File"
				className="flex h-32 w-64 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 text-center text-sm text-gray-700 dark:border-gray-600 dark:text-gray-300"
			>
				<span>Right-click me</span>
				<span className="text-xs">
					Right-click, or focus and press Shift+F10
				</span>
			</section>
		</ContextMenu>
	);
}

const OVERVIEW_RAIL_HEIGHT = '22rem';

const OVERVIEW_TAB_ITEMS = ['Tab 1', 'Tab 2', 'Tab 3'].map((title, index) => ({
	title,
	content: (
		<p className="text-sm text-gray-700 dark:text-gray-300">
			Content for tab {index + 1}.
		</p>
	),
}));

export function OverviewTabs() {
	return (
		<div className="w-96">
			<Tabs items={OVERVIEW_TAB_ITEMS} />
		</div>
	);
}

export function OverviewNavRail() {
	return <DemoRail height={OVERVIEW_RAIL_HEIGHT} />;
}

export function OverviewTabBar() {
	return <ShortLabelsExample />;
}

export function OverviewSidebar() {
	return <IconsExample />;
}

function openModal(): void {
	void Modal.call({
		title: 'Modal title',
		children: 'Modal content goes here.',
	});
}

export function OverviewModal() {
	return <Button onClick={openModal}>Open modal</Button>;
}

function openConfirmation(): void {
	void ConfirmModal.call({
		title: 'Confirm action',
		children: 'Modal content goes here.',
	});
}

export function OverviewConfirmModal() {
	return <Button onClick={openConfirmation}>Open confirm</Button>;
}

export function OverviewPopover() {
	return <FiltersExample />;
}

export function OverviewTooltip() {
	return (
		<Tooltip content="Helpful text">
			<Button variant="outline" color="neutral">
				Hover me
			</Button>
		</Tooltip>
	);
}

export function OverviewDrawer() {
	return <DrawerTrigger />;
}

export function OverviewBottomSheet() {
	return <BottomSheetTrigger />;
}

const OVERLAY_PANEL_CLASS_NAME =
	'!fixed !inset-y-0 !right-0 !z-40 !h-auto !shadow-2xl';

/** The panel is forced over the page: the card has no layout row to dock it in. */
export function OverviewSidePanel() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Show details</Button>
			<SidePanel
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title="Details"
				focusOnOpen
				panelClassName={OVERLAY_PANEL_CLASS_NAME}
			>
				Status: Active
			</SidePanel>
		</>
	);
}

export function OverviewToaster() {
	return <ToasterDemo />;
}
