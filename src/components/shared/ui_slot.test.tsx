import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Alert } from '#components/alert/alert';
import { AppBar } from '#components/app_bar/app_bar';
import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { CharacterCount } from '#components/character_count/character_count';
import { Checkbox } from '#components/checkbox/checkbox';
import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import { Chip } from '#components/chip/chip';
import { Combobox } from '#components/combobox/combobox';
import { ContextMenu } from '#components/context_menu/context_menu';
import { CopyButton } from '#components/copy_button/copy_button';
import { Drawer } from '#components/drawer/drawer';
import { Highlight } from '#components/highlight/highlight';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { Kbd } from '#components/kbd/kbd';
import { Menu } from '#components/menu/menu';
import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';
import { Notice } from '#components/notice/notice';
import { Popover } from '#components/popover/popover';
import { RadioOptions } from '#components/radio_options/radio_options';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { Select } from '#components/select/select';
import { installExitTransition } from '#components/shared/exit_test_style';
import { UI_SLOT_NAMES } from '#components/shared/ui_slot';
import { SidePanel } from '#components/side_panel/side_panel';
import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { Spinner } from '#components/spinner/spinner';
import { SplitButton } from '#components/split_button/split_button';
import { Switch } from '#components/switch/switch';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarButton } from '#components/tab_bar/tab_bar_button';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { Tabs } from '#components/tabs/tabs';
import { Textarea } from '#components/textarea/textarea';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { Toolbar } from '#components/toolbar/toolbar';
import { Tooltip } from '#components/tooltip/tooltip';

const FRUITS = [
	{ value: 'a', label: 'Apple', icon: 'ms-icon-check', description: 'Red' },
	{ value: 'b', label: 'Banana' },
];
const PLAIN_FRUITS = [
	{ value: 'a', label: 'Apple' },
	{ value: 'b', label: 'Banana' },
];
const SLOT_NAME_PATTERN = /^[a-z]+(-[a-z]+)*$/;
const renderedSlotNames = new Set<string>();

beforeEach(() => installExitTransition());

function noop() {}

function findSlotElement(slotName: string): HTMLElement {
	const element = document.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

function recordRenderedSlotNames(): number {
	const elements = document.querySelectorAll('[data-ms-slot]');
	for (const element of elements) {
		const slotName = element.getAttribute('data-ms-slot') ?? '';
		expect(slotName).toMatch(SLOT_NAME_PATTERN);
		expect(UI_SLOT_NAMES).toContain(slotName);
		renderedSlotNames.add(slotName);
	}
	return elements.length;
}

describe('data-ms-slot', () => {
	test('should name the parts of the buttons, the tooltip, the tabs, the input and the card', async () => {
		render(
			<>
				<ModalProvider />
				<Button startIcon="ms-icon-check" disabledReason="Not yet">
					Reason
				</Button>
				<Button loading>Busy</Button>
				<IconButton icon="ms-icon-check" aria-label="Icon" />
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Split
				</SplitButton>
				<CopyButton value="text" />
				<Tooltip content="Tip">
					<button>Hover</button>
				</Tooltip>
				<Tabs
					aria-label="Sections"
					items={[
						{ title: 'One', content: 'First', icon: 'ms-icon-check' },
						{ title: 'Two', content: 'Second' },
					]}
				/>
				<Input
					required
					label="Name"
					description="Your name"
					error="Required"
					showCharCount
					maxLength={20}
				/>
				<Input label="Search" startIcon="ms-icon-search" end="Ctrl K" />
				<Card title="Title" description="About">
					Body
				</Card>
			</>
		);
		act(() => {
			fireEvent.pointerEnter(findSlotElement('tooltip'));
			void Modal.call({ title: 'Hello', children: 'Body' });
			void ConfirmModal.call({ title: 'Sure?' });
		});
		await screen.findByRole('dialog');
		await screen.findByRole('alertdialog');

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the text fields and the character count', () => {
		render(
			<>
				<Textarea
					required
					label="Notes"
					description="Free text"
					error="Required"
					showCharCount
					maxLength={20}
				/>
				<Select
					required
					label="Fruit"
					description="Pick one"
					error="Required"
					options={PLAIN_FRUITS}
				/>
				<CharacterCount current={5} min={2} max={20} showMin showMax />
			</>
		);

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the checkbox, the switch and the option groups', () => {
		render(
			<>
				<Checkbox
					label="Accept"
					required
					description="Needed"
					error="Required"
					defaultChecked
				/>
				<Checkbox
					label="Mixed"
					variant="card"
					description="Card"
					indeterminate
				/>
				<Switch label="Wifi" required description="Radio" error="Off" />
				<CheckboxOptions
					label="Fruits"
					required
					error="Pick"
					defaultValues={['a']}
					options={FRUITS}
				/>
				<RadioOptions
					label="Fruit"
					required
					error="Pick"
					defaultValue="a"
					options={FRUITS}
				/>
			</>
		);

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the comboboxes, their dropdown and their options', () => {
		render(
			<>
				<Combobox
					required
					label="Fruit"
					description="Pick"
					error="Required"
					options={PLAIN_FRUITS}
					defaultValue="a"
				/>
				<MultiCombobox
					required
					label="Fruits"
					description="Pick"
					error="Required"
					options={PLAIN_FRUITS}
					defaultValues={['a']}
					maxSelectedValues={3}
					maxDisplayedValues={1}
				/>
				<MultiCombobox
					label="Empty"
					placeholder="Pick"
					options={PLAIN_FRUITS}
				/>
			</>
		);
		act(() => {
			fireEvent.click(findSlotElement('combobox-field'));
			fireEvent.click(findSlotElement('multi-combobox-field'));
		});

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the menus, the context menu, the popover and the split button menu', () => {
		render(
			<>
				<Menu trigger={<button>Open menu</button>}>
					<MenuGroup label="Group">
						<MenuItem onClick={noop} icon="ms-icon-check" trailing="K" selected>
							One
						</MenuItem>
					</MenuGroup>
					<MenuSeparator />
					<MenuItem href="/two">Two</MenuItem>
				</Menu>
				<ContextMenu
					aria-label="Actions"
					items={<MenuItem onClick={noop}>A</MenuItem>}
				>
					<p>Area</p>
				</ContextMenu>
				<Popover trigger={<button>Open popover</button>} aria-label="Panel">
					Body
				</Popover>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More menu"
				>
					Split
				</SplitButton>
			</>
		);
		act(() => {
			fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
			fireEvent.contextMenu(findSlotElement('context-menu'));
			fireEvent.click(screen.getByRole('button', { name: 'Open popover' }));
			fireEvent.click(screen.getByRole('button', { name: 'More menu' }));
		});

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the drawer, the bottom sheet and the side panel', () => {
		render(
			<>
				<Drawer
					isOpen
					onClose={noop}
					onWidthChange={noop}
					title="Drawer"
					footer="Foot"
				>
					Body
				</Drawer>
				<BottomSheet
					isOpen
					onClose={noop}
					title="Sheet"
					expandable
					footer="Foot"
				>
					Body
				</BottomSheet>
				<SidePanel
					isOpen
					onClose={noop}
					onWidthChange={noop}
					title="Panel"
					footer="Foot"
					actions={<span>Count</span>}
				>
					Body
				</SidePanel>
			</>
		);

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the toolbar, the bars, the rail and the theme toggle', () => {
		render(
			<>
				<Toolbar aria-label="Tools">
					<button>One</button>
				</Toolbar>
				<AppBar start="Start" title="Title" end="End" />
				<TabBar aria-label="Main">
					<TabBarLink href="/" icon="ms-icon-check">
						Home
					</TabBarLink>
					<TabBarButton icon="ms-icon-check" badge="3">
						More
					</TabBarButton>
				</TabBar>
				<NavRail aria-label="Rail" header="Logo" footer="">
					<NavRailLink href="/" icon="ms-icon-check">
						Home
					</NavRailLink>
					<NavRailButton icon="ms-icon-check" badge="3">
						More
					</NavRailButton>
				</NavRail>
				<NavRail
					aria-label="Rail with a footer"
					footer={
						<NavRailLink href="/" icon="ms-icon-check">
							Settings
						</NavRailLink>
					}
				>
					<NavRailLink href="/" icon="ms-icon-check">
						Home
					</NavRailLink>
				</NavRail>
				<NavRail
					aria-label="Rail with a menu"
					footer={
						<NavRailMenu icon="ms-icon-check" label="Account">
							<MenuItem onClick={noop}>Profile</MenuItem>
						</NavRailMenu>
					}
				>
					<NavRailLink href="/" icon="ms-icon-check">
						Home
					</NavRailLink>
				</NavRail>
				<ThemeToggle />
			</>
		);

		fireEvent.click(screen.getByRole('button', { name: 'Account' }));

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the alert, the notice, the avatar, the badge, the highlight, the key and the spinner', async () => {
		render(
			<>
				<Alert title="Title" actions={<button>Go</button>} onDismiss={noop}>
					Body
				</Alert>
				<Avatar name="Ada" src="/ada.png" />
				<Notice actions={<button>Go</button>} onDismiss={noop}>
					Body
				</Notice>
				<Badge>New</Badge>
				<Highlight text="Hello world" ranges={[0, 5]} />
				<Kbd>K</Kbd>
				<SegmentedControl
					legend="View"
					options={[{ value: 'list', label: 'List', icon: 'ms-icon-info' }]}
					value="list"
					onChange={noop}
				/>
				<Chip pressed icon="ms-icon-info" badge={3}>
					Action
				</Chip>
				<Spinner label="Wait" />
			</>
		);
		await screen.findByText('Wait');

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should name the parts of the toaster and its toasts', async () => {
		render(<Toaster />);
		act(() => {
			toast('Saved', {
				description: 'All good',
				action: { label: 'Undo', onClick: noop },
				duration: 10_000,
			});
		});
		await screen.findByText('Saved');

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should render an unstyled toast action with its slot', async () => {
		render(<Toaster unstyled />);
		act(() => {
			toast('Saved', { action: { label: 'Undo', onClick: noop } });
		});
		await screen.findByText('Saved');

		expect(findSlotElement('toaster-action')).toBeInTheDocument();
	});

	test('should name the parts of the sidebar, in the page and over it', async () => {
		render(
			<SidebarProvider isOpen onOpenChange={noop}>
				<Sidebar label="Main" header="Head" footer="Foot" onWidthChange={noop}>
					Body
				</Sidebar>
			</SidebarProvider>
		);
		expect(recordRenderedSlotNames()).toBeGreaterThan(0);

		vi.stubGlobal('matchMedia', () => ({
			matches: false,
			addEventListener: noop,
			removeEventListener: noop,
		}));
		render(
			<SidebarProvider isOpen onOpenChange={noop}>
				<SidebarToggle />
				<Sidebar label="Over" header="Head" footer="Foot">
					Body
				</Sidebar>
			</SidebarProvider>
		);
		fireEvent.click(findSlotElement('sidebar-toggle'));
		await screen.findByRole('dialog');

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
		vi.unstubAllGlobals();
	});

	test('should name the parts of the sidebar entries', () => {
		render(
			<SidebarProvider isOpen={false} onOpenChange={noop}>
				<Sidebar label="Main" collapsed="icons">
					<SidebarSection title="Projects">
						<SidebarLink href="/" icon="ms-icon-check" end="3" actions="Edit">
							Inbox
						</SidebarLink>
						<SidebarButton icon="ms-icon-check">Search</SidebarButton>
					</SidebarSection>
					<SidebarMenu icon="ms-icon-check" label="Account">
						<MenuItem onClick={noop}>Profile</MenuItem>
					</SidebarMenu>
				</Sidebar>
			</SidebarProvider>
		);
		fireEvent.click(findSlotElement('sidebar-menu-button'));

		expect(recordRenderedSlotNames()).toBeGreaterThan(0);
	});

	test('should have rendered exactly the slot names of the list', () => {
		expect(Array.from(renderedSlotNames).sort()).toEqual(
			[...UI_SLOT_NAMES].sort()
		);
	});
});
