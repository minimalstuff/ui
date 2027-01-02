import '@testing-library/jest-dom/vitest';

import { useFloating } from '@floating-ui/react-dom';
import type * as FloatingUiModule from '@floating-ui/react-dom';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	expectTypeOf,
	test,
	vi,
} from 'vitest';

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
import * as components from '#components/index';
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
import { MAIN_PARTS } from '#components/shared/main_parts';
import { UI_SLOT_NAMES } from '#components/shared/ui_slot';
import { type UISlotName } from '#components/shared/ui_slot';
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
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';
import { UIProvider } from '#components/ui_provider/ui_provider';
import { useToastStore } from '#stores/toast_store/toast_store';

vi.mock('@floating-ui/react-dom', async (importOriginal) => {
	const actual = await importOriginal<typeof FloatingUiModule>();
	return {
		...actual,
		useFloating: vi.fn<typeof actual.useFloating>(actual.useFloating),
	};
});

type AllKeys<TUnion> = TUnion extends unknown ? keyof TUnion : never;

type DefaultCheck = {
	/** Defaults holding exactly the prop under test. */
	defaults: UIComponentDefaults;
	/** The slot of the element the prop must reach. */
	slot: UISlotName;
	hasClasses?: readonly string[];
	lacksClasses?: readonly string[];
	hasAttributes?: Readonly<Record<string, string>>;
	/** Selectors no descendant of the slot element may match. */
	lacksDescendants?: readonly string[];
	/** The placement floating-ui must have been given, for the side and align defaults. */
	placements?: readonly string[];
	/** Replaces the mount of the row, for a prop only visible next to another one. */
	mount?: (defaults: UIComponentDefaults) => Promise<void> | void;
};

type CoverageRow<TName extends keyof UIComponentDefaults> = {
	name: TName;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	/** One check per prop of the defaults type: a prop added without a row fails the type check. */
	checks: Record<
		AllKeys<NonNullable<UIComponentDefaults[TName]>>,
		DefaultCheck
	>;
};

type ErasedRow = {
	name: keyof UIComponentDefaults;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	checks: Record<string, DefaultCheck>;
};

function noop() {}

function defineRow<TName extends keyof UIComponentDefaults>(
	row: CoverageRow<TName>
): ErasedRow & { readonly name: TName } {
	return row;
}

function mountInProvider(
	defaults: UIComponentDefaults,
	subject: ReactNode
): void {
	render(<UIProvider components={defaults}>{subject}</UIProvider>);
}

async function mountModal(
	defaults: UIComponentDefaults,
	open: () => void,
	role: 'dialog' | 'alertdialog'
): Promise<void> {
	render(
		<UIProvider components={defaults}>
			<ModalProvider />
		</UIProvider>
	);
	act(open);
	await screen.findByRole(role);
}

function findSlot(root: HTMLElement, slotName: string): HTMLElement {
	const element = root.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

function mountSidebar(
	defaults: UIComponentDefaults,
	{
		isOpen = true,
		onWidthChange,
	}: Readonly<{ isOpen?: boolean; onWidthChange?: () => void }> = {}
): void {
	mountInProvider(
		defaults,
		<SidebarProvider isOpen={isOpen} onOpenChange={noop}>
			<SidebarToggle />
			<Sidebar
				label="Main"
				header="Head"
				footer="Foot"
				onWidthChange={onWidthChange}
			>
				Body
			</Sidebar>
		</SidebarProvider>
	);
}

/** Every media query fails, so the sidebar opens over the page. */
async function mountOverlaySidebar(
	defaults: UIComponentDefaults
): Promise<void> {
	vi.stubGlobal('matchMedia', () => ({
		matches: false,
		addEventListener: noop,
		removeEventListener: noop,
	}));
	mountSidebar(defaults);
	fireEvent.click(findSlot(document.body, 'sidebar-toggle'));
	await screen.findByRole('dialog');
}

function mountSidebarEntry(
	defaults: UIComponentDefaults,
	entry: ReactNode,
	{
		isOpen = true,
		collapsed,
	}: Readonly<{ isOpen?: boolean; collapsed?: 'icons' }> = {}
): void {
	mountInProvider(
		defaults,
		<SidebarProvider isOpen={isOpen} onOpenChange={noop}>
			<Sidebar label="Main" collapsed={collapsed}>
				{entry}
			</Sidebar>
		</SidebarProvider>
	);
}

function mountSidebarCollapsingTo(
	defaults: UIComponentDefaults,
	collapsed: 'icons' | 'rail',
	isOpen: boolean
): void {
	mountInProvider(
		defaults,
		<SidebarProvider isOpen={isOpen} onOpenChange={noop}>
			<Sidebar label="Main" collapsed={collapsed}>
				Body
			</Sidebar>
		</SidebarProvider>
	);
}

/** Hovers the entry of a column collapsed to icons, and expects no tooltip. */
function mountIconsSidebarWithoutTooltip(defaults: UIComponentDefaults): void {
	mountSidebarEntry(
		defaults,
		<SidebarLink href="/" icon="ms-icon-check">
			Inbox
		</SidebarLink>,
		{ isOpen: false, collapsed: 'icons' }
	);
	fireEvent.pointerEnter(findSlot(document.body, 'tooltip'));
	expect(screen.queryByRole('tooltip')).toBeNull();
}

function mountSidebarMenu(defaults: UIComponentDefaults): void {
	mountSidebarEntry(
		defaults,
		<SidebarMenu icon="ms-icon-check" label="Account">
			<MenuItem onClick={noop}>Profile</MenuItem>
		</SidebarMenu>
	);
	act(() => {
		fireEvent.click(screen.getByRole('button', { name: 'Account' }));
	});
}

const FRUITS = [
	{ value: 'a', label: 'Apple' },
	{ value: 'b', label: 'Banana' },
];

function TabsSubject({
	variant,
}: Readonly<{ variant?: 'line' | 'segmented' }>) {
	return (
		<Tabs
			aria-label="Sections"
			variant={variant}
			items={[
				{ title: 'One', content: 'First' },
				{ title: 'Two', content: 'Second' },
			]}
		/>
	);
}

const ROWS = [
	defineRow({
		name: 'Button',
		mount: (defaults) => mountInProvider(defaults, <Button>Go</Button>),
		checks: {
			size: {
				defaults: { Button: { size: 'lg' } },
				slot: 'button',
				hasClasses: ['ms-py-3'],
			},
			className: {
				defaults: { Button: { className: 'from-provider' } },
				slot: 'button',
				hasClasses: ['from-provider'],
			},
			fullWidth: {
				defaults: { Button: { fullWidth: true } },
				slot: 'button',
				hasClasses: ['ms-w-full'],
			},
			unstyled: {
				defaults: { Button: { unstyled: true } },
				slot: 'button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { Button: { variant: 'outline' } },
				slot: 'button',
				lacksClasses: ['ms-bg-primary'],
			},
			color: {
				defaults: { Button: { color: 'danger' } },
				slot: 'button',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { Button: { radius: 'full' } },
				slot: 'button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'IconButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<IconButton icon="ms-icon-check" aria-label="Go" />
			),
		checks: {
			size: {
				defaults: { IconButton: { size: 'lg' } },
				slot: 'icon-button',
				hasClasses: ['ms-p-3'],
			},
			className: {
				defaults: { IconButton: { className: 'from-provider' } },
				slot: 'icon-button',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { IconButton: { unstyled: true } },
				slot: 'icon-button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { IconButton: { variant: 'solid' } },
				slot: 'icon-button',
				hasClasses: ['ms-bg-neutral'],
			},
			color: {
				defaults: { IconButton: { color: 'danger' } },
				slot: 'icon-button',
				hasClasses: ['ms-border-danger-border'],
			},
			radius: {
				defaults: { IconButton: { radius: 'full' } },
				slot: 'icon-button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'SplitButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			),
		checks: {
			size: {
				defaults: { SplitButton: { size: 'lg' } },
				slot: 'split-button-main',
				hasClasses: ['ms-py-3'],
			},
			menuAlign: {
				defaults: { SplitButton: { menuAlign: 'start' } },
				slot: 'split-button-trigger',
				placements: ['bottom-start'],
			},
			className: {
				defaults: { SplitButton: { className: 'from-provider' } },
				slot: 'split-button',
				hasClasses: ['from-provider'],
			},
			mainButtonClassName: {
				defaults: { SplitButton: { mainButtonClassName: 'from-provider' } },
				slot: 'split-button-main',
				hasClasses: ['from-provider'],
			},
			menuButtonClassName: {
				defaults: { SplitButton: { menuButtonClassName: 'from-provider' } },
				slot: 'split-button-trigger',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { SplitButton: { unstyled: true } },
				slot: 'split-button-main',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { SplitButton: { variant: 'outline' } },
				slot: 'split-button-main',
				lacksClasses: ['ms-bg-primary'],
			},
			color: {
				defaults: { SplitButton: { color: 'danger' } },
				slot: 'split-button-main',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { SplitButton: { radius: 'full' } },
				slot: 'split-button-trigger',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'CopyButton',
		mount: (defaults) => mountInProvider(defaults, <CopyButton value="text" />),
		checks: {
			size: {
				defaults: { CopyButton: { size: 'lg' } },
				slot: 'copy-button',
				hasClasses: ['ms-p-3'],
			},
			className: {
				defaults: { CopyButton: { className: 'from-provider' } },
				slot: 'copy-button',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { CopyButton: { unstyled: true } },
				slot: 'copy-button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { CopyButton: { variant: 'solid' } },
				slot: 'copy-button',
				hasClasses: ['ms-bg-neutral'],
			},
			color: {
				defaults: { CopyButton: { color: 'danger' } },
				slot: 'copy-button',
				hasClasses: ['ms-border-danger-border'],
			},
			radius: {
				defaults: { CopyButton: { radius: 'full' } },
				slot: 'copy-button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'Tooltip',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<Tooltip content="Helpful text">
					<button>Hover me</button>
				</Tooltip>
			);
			act(() => {
				fireEvent.pointerEnter(findSlot(document.body, 'tooltip'));
			});
		},
		checks: {
			position: {
				defaults: { Tooltip: { position: 'bottom' } },
				slot: 'tooltip-panel',
				hasClasses: ['ms-tooltip-enter-bottom'],
			},
			radius: {
				defaults: { Tooltip: { radius: 'full' } },
				slot: 'tooltip-panel',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Tooltip: { unstyled: true } },
				slot: 'tooltip-panel',
				lacksClasses: ['ms-bg-surface-inverse'],
			},
			panelClassName: {
				defaults: { Tooltip: { panelClassName: 'from-provider' } },
				slot: 'tooltip-panel',
				hasClasses: ['from-provider'],
			},
			className: {
				defaults: { Tooltip: { className: 'from-provider' } },
				slot: 'tooltip',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Modal',
		mount: (defaults) =>
			mountModal(
				defaults,
				() => {
					void Modal.call({ title: 'Hello', children: 'Body' });
				},
				'dialog'
			),
		checks: {
			size: {
				defaults: { Modal: { size: 'lg' } },
				slot: 'modal-panel',
				hasClasses: ['ms-modal-max-width-lg'],
			},
			height: {
				defaults: { Modal: { height: 'fixed' } },
				slot: 'modal-panel',
				hasClasses: ['ms-modal-height-fixed'],
			},
			phoneLayout: {
				defaults: { Modal: { phoneLayout: 'sheet' } },
				slot: 'modal-panel',
				hasAttributes: { 'data-phone-layout': 'sheet' },
			},
			radius: {
				defaults: { Modal: { radius: 'full' } },
				slot: 'modal-panel',
				hasClasses: ['ms-rounded-full'],
			},
			className: {
				defaults: { Modal: { className: 'from-provider' } },
				slot: 'modal-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { Modal: { panelClassName: 'from-provider' } },
				slot: 'modal-panel',
				hasClasses: ['from-provider'],
			},
			backdropClassName: {
				defaults: { Modal: { backdropClassName: 'from-provider' } },
				slot: 'modal-backdrop',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Modal: { headerClassName: 'from-provider' } },
				slot: 'modal-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { Modal: { footerClassName: 'from-provider' } },
				slot: 'modal-footer',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { Modal: { closeButtonClassName: 'from-provider' } },
				slot: 'modal-close',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { Modal: { unstyled: true } },
				slot: 'modal-panel',
				lacksClasses: ['ms-scheme'],
			},
		},
	}),
	defineRow({
		name: 'ConfirmModal',
		mount: (defaults) =>
			mountModal(
				defaults,
				() => {
					void ConfirmModal.call({ title: 'Sure?' });
				},
				'alertdialog'
			),
		checks: {
			confirmColor: {
				defaults: { ConfirmModal: { confirmColor: 'danger' } },
				slot: 'confirm-modal-confirm',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { ConfirmModal: { radius: 'full' } },
				slot: 'confirm-modal-panel',
				hasClasses: ['ms-rounded-full'],
			},
			className: {
				defaults: { ConfirmModal: { className: 'from-provider' } },
				slot: 'confirm-modal-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { ConfirmModal: { panelClassName: 'from-provider' } },
				slot: 'confirm-modal-panel',
				hasClasses: ['from-provider'],
			},
			backdropClassName: {
				defaults: { ConfirmModal: { backdropClassName: 'from-provider' } },
				slot: 'confirm-modal-backdrop',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { ConfirmModal: { headerClassName: 'from-provider' } },
				slot: 'confirm-modal-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { ConfirmModal: { footerClassName: 'from-provider' } },
				slot: 'confirm-modal-footer',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { ConfirmModal: { closeButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-close',
				hasClasses: ['from-provider'],
			},
			confirmButtonClassName: {
				defaults: { ConfirmModal: { confirmButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-confirm',
				hasClasses: ['from-provider'],
			},
			cancelButtonClassName: {
				defaults: { ConfirmModal: { cancelButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-cancel',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Tabs',
		mount: (defaults) => mountInProvider(defaults, <TabsSubject />),
		checks: {
			variant: {
				defaults: { Tabs: { variant: 'segmented' } },
				slot: 'tabs-list',
				hasClasses: ['ms-bg-neutral-soft'],
			},
			orientation: {
				defaults: { Tabs: { orientation: 'vertical' } },
				slot: 'tabs-list',
				hasClasses: ['ms-flex-col'],
			},
			size: {
				defaults: { Tabs: { size: 'lg' } },
				slot: 'tabs-tab',
				hasClasses: ['ms-py-3'],
			},
			radius: {
				defaults: { Tabs: { radius: 'full' } },
				slot: 'tabs-list',
				hasClasses: ['ms-rounded-full'],
				mount: (defaults) =>
					mountInProvider(defaults, <TabsSubject variant="segmented" />),
			},
			fullWidth: {
				defaults: { Tabs: { fullWidth: true } },
				slot: 'tabs-tab',
				hasClasses: ['ms-flex-1'],
			},
			unstyled: {
				defaults: { Tabs: { unstyled: true } },
				slot: 'tabs-tab',
				lacksClasses: ['ms-font-medium'],
			},
			animated: {
				defaults: { Tabs: { animated: false } },
				slot: 'tabs-panel',
				lacksDescendants: ['.ms-tabs-panel-inner'],
			},
			className: {
				defaults: { Tabs: { className: 'from-provider' } },
				slot: 'tabs',
				hasClasses: ['from-provider'],
			},
			tabListClassName: {
				defaults: { Tabs: { tabListClassName: 'from-provider' } },
				slot: 'tabs-list',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { Tabs: { panelClassName: 'from-provider' } },
				slot: 'tabs-panel',
				hasClasses: ['from-provider'],
			},
			tabClassName: {
				defaults: { Tabs: { tabClassName: 'from-provider' } },
				slot: 'tabs-tab',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Input',
		mount: (defaults) =>
			mountInProvider(defaults, <Input label="Name" description="Your name" />),
		checks: {
			radius: {
				defaults: { Input: { radius: 'full' } },
				slot: 'input-field',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Input: { unstyled: true } },
				slot: 'input-field',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { Input: { className: 'from-provider' } },
				slot: 'input-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Input: { wrapperClassName: 'from-provider' } },
				slot: 'input',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Card',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Card title="Title" description="About">
					Body
				</Card>
			),
		checks: {
			titleSize: {
				defaults: { Card: { titleSize: 'sm' } },
				slot: 'card-title',
				hasClasses: ['ms-text-base'],
			},
			padding: {
				defaults: { Card: { padding: 'lg' } },
				slot: 'card',
				hasClasses: ['ms-p-8'],
			},
			radius: {
				defaults: { Card: { radius: 'full' } },
				slot: 'card',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Card: { unstyled: true } },
				slot: 'card',
				lacksClasses: ['ms-border'],
			},
			className: {
				defaults: { Card: { className: 'from-provider' } },
				slot: 'card',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Card: { headerClassName: 'from-provider' } },
				slot: 'card-header',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Textarea',
		mount: (defaults) => mountInProvider(defaults, <Textarea label="Notes" />),
		checks: {
			radius: {
				defaults: { Textarea: { radius: 'full' } },
				slot: 'textarea-field',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Textarea: { unstyled: true } },
				slot: 'textarea-field',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { Textarea: { className: 'from-provider' } },
				slot: 'textarea-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Textarea: { wrapperClassName: 'from-provider' } },
				slot: 'textarea',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Select',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Select label="Fruit" options={[{ value: 'a', label: 'A' }]} />
			),
		checks: {
			radius: {
				defaults: { Select: { radius: 'full' } },
				slot: 'select-field',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Select: { unstyled: true } },
				slot: 'select-field',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { Select: { className: 'from-provider' } },
				slot: 'select-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Select: { wrapperClassName: 'from-provider' } },
				slot: 'select',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'CharacterCount',
		mount: (defaults) =>
			mountInProvider(defaults, <CharacterCount current={5} max={20} />),
		checks: {
			unstyled: {
				defaults: { CharacterCount: { unstyled: true } },
				slot: 'character-count',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { CharacterCount: { className: 'from-provider' } },
				slot: 'character-count',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Checkbox',
		mount: (defaults) => mountInProvider(defaults, <Checkbox label="Accept" />),
		checks: {
			radius: {
				defaults: { Checkbox: { radius: 'full' } },
				slot: 'checkbox-box',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Checkbox: { unstyled: true } },
				slot: 'checkbox',
				lacksClasses: ['ms-scheme'],
			},
			fullWidth: {
				defaults: { Checkbox: { fullWidth: true } },
				slot: 'checkbox',
				hasClasses: ['ms-w-full'],
			},
			variant: {
				defaults: { Checkbox: { variant: 'card' } },
				slot: 'checkbox-row',
				hasClasses: ['ms-px-3'],
			},
			className: {
				defaults: { Checkbox: { className: 'from-provider' } },
				slot: 'checkbox-box',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Checkbox: { wrapperClassName: 'from-provider' } },
				slot: 'checkbox',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Switch',
		mount: (defaults) => mountInProvider(defaults, <Switch label="Wifi" />),
		checks: {
			unstyled: {
				defaults: { Switch: { unstyled: true } },
				slot: 'switch',
				lacksClasses: ['ms-scheme'],
			},
			fullWidth: {
				defaults: { Switch: { fullWidth: true } },
				slot: 'switch',
				hasClasses: ['ms-w-full'],
			},
			className: {
				defaults: { Switch: { className: 'from-provider' } },
				slot: 'switch-track',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Switch: { wrapperClassName: 'from-provider' } },
				slot: 'switch',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'CheckboxOptions',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<CheckboxOptions label="Pick" options={['a', 'b']} />
			),
		checks: {
			orientation: {
				defaults: { CheckboxOptions: { orientation: 'horizontal' } },
				slot: 'checkbox-options-list',
				hasClasses: ['ms-flex-row'],
			},
			radius: {
				defaults: { CheckboxOptions: { radius: 'none' } },
				slot: 'checkbox-options-option',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { CheckboxOptions: { unstyled: true } },
				slot: 'checkbox-options-option',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { CheckboxOptions: { className: 'from-provider' } },
				slot: 'checkbox-options-option',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { CheckboxOptions: { wrapperClassName: 'from-provider' } },
				slot: 'checkbox-options',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'RadioOptions',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<RadioOptions label="Pick" options={['a', 'b']} />
			),
		checks: {
			orientation: {
				defaults: { RadioOptions: { orientation: 'horizontal' } },
				slot: 'radio-options-list',
				hasClasses: ['ms-flex-row'],
			},
			radius: {
				defaults: { RadioOptions: { radius: 'none' } },
				slot: 'radio-options-option',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { RadioOptions: { unstyled: true } },
				slot: 'radio-options-option',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { RadioOptions: { className: 'from-provider' } },
				slot: 'radio-options-option',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { RadioOptions: { wrapperClassName: 'from-provider' } },
				slot: 'radio-options',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Combobox',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<Combobox label="Fruit" options={FRUITS} defaultValue="a" />
			);
			act(() => {
				fireEvent.click(findSlot(document.body, 'combobox-field'));
			});
		},
		checks: {
			radius: {
				defaults: { Combobox: { radius: 'none' } },
				slot: 'combobox-field',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Combobox: { unstyled: true } },
				slot: 'combobox-field',
				lacksClasses: ['ms-py-2'],
			},
			className: {
				defaults: { Combobox: { className: 'from-provider' } },
				slot: 'combobox-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Combobox: { wrapperClassName: 'from-provider' } },
				slot: 'combobox',
				hasClasses: ['from-provider'],
			},
			dropdownClassName: {
				defaults: { Combobox: { dropdownClassName: 'from-provider' } },
				slot: 'combobox-dropdown',
				hasClasses: ['from-provider'],
			},
			optionLabelOverflow: {
				defaults: { Combobox: { optionLabelOverflow: 'truncate' } },
				slot: 'combobox-listbox',
				hasClasses: ['ms-w-0'],
			},
		},
	}),
	defineRow({
		name: 'MultiCombobox',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<MultiCombobox label="Fruit" options={FRUITS} defaultValues={['a']} />
			);
			act(() => {
				fireEvent.click(findSlot(document.body, 'multi-combobox-field'));
			});
		},
		checks: {
			radius: {
				defaults: { MultiCombobox: { radius: 'none' } },
				slot: 'multi-combobox-field',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { MultiCombobox: { unstyled: true } },
				slot: 'multi-combobox-field',
				lacksClasses: ['ms-py-2'],
			},
			className: {
				defaults: { MultiCombobox: { className: 'from-provider' } },
				slot: 'multi-combobox-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { MultiCombobox: { wrapperClassName: 'from-provider' } },
				slot: 'multi-combobox',
				hasClasses: ['from-provider'],
			},
			dropdownClassName: {
				defaults: { MultiCombobox: { dropdownClassName: 'from-provider' } },
				slot: 'multi-combobox-dropdown',
				hasClasses: ['from-provider'],
			},
			optionLabelOverflow: {
				defaults: { MultiCombobox: { optionLabelOverflow: 'truncate' } },
				slot: 'multi-combobox-listbox',
				hasClasses: ['ms-w-0'],
			},
		},
	}),
	defineRow({
		name: 'Menu',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<Menu trigger={<button>Open</button>}>
					<MenuItem onClick={noop}>One</MenuItem>
				</Menu>
			);
			act(() => {
				fireEvent.click(screen.getByRole('button', { name: 'Open' }));
			});
		},
		checks: {
			side: {
				defaults: { Menu: { side: 'top' } },
				slot: 'menu-panel',
				placements: ['top-start'],
			},
			align: {
				defaults: { Menu: { align: 'end' } },
				slot: 'menu-panel',
				placements: ['bottom-end'],
			},
			radius: {
				defaults: { Menu: { radius: 'none' } },
				slot: 'menu-panel',
				hasClasses: ['ms-rounded-none'],
			},
			className: {
				defaults: { Menu: { className: 'from-provider' } },
				slot: 'menu',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { Menu: { unstyled: true } },
				slot: 'menu-panel',
				lacksClasses: ['ms-border'],
			},
			panelClassName: {
				defaults: { Menu: { panelClassName: 'from-provider' } },
				slot: 'menu-panel',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Popover',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<Popover trigger={<button>Open</button>} aria-label="Panel">
					Body
				</Popover>
			);
			act(() => {
				fireEvent.click(screen.getByRole('button', { name: 'Open' }));
			});
		},
		checks: {
			side: {
				defaults: { Popover: { side: 'top' } },
				slot: 'popover-panel',
				placements: ['top-start'],
			},
			align: {
				defaults: { Popover: { align: 'end' } },
				slot: 'popover-panel',
				placements: ['bottom-end'],
			},
			radius: {
				defaults: { Popover: { radius: 'none' } },
				slot: 'popover-panel',
				hasClasses: ['ms-rounded-none'],
			},
			className: {
				defaults: { Popover: { className: 'from-provider' } },
				slot: 'popover',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { Popover: { unstyled: true } },
				slot: 'popover-panel',
				lacksClasses: ['ms-border'],
			},
			panelClassName: {
				defaults: { Popover: { panelClassName: 'from-provider' } },
				slot: 'popover-panel',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'ContextMenu',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<ContextMenu
					aria-label="Actions"
					items={<MenuItem onClick={noop}>One</MenuItem>}
				>
					<p>Area</p>
				</ContextMenu>
			);
			act(() => {
				fireEvent.contextMenu(findSlot(document.body, 'context-menu'));
			});
		},
		checks: {
			radius: {
				defaults: { ContextMenu: { radius: 'none' } },
				slot: 'context-menu-panel',
				hasClasses: ['ms-rounded-none'],
			},
			className: {
				defaults: { ContextMenu: { className: 'from-provider' } },
				slot: 'context-menu',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { ContextMenu: { unstyled: true } },
				slot: 'context-menu-panel',
				lacksClasses: ['ms-border'],
			},
			panelClassName: {
				defaults: { ContextMenu: { panelClassName: 'from-provider' } },
				slot: 'context-menu-panel',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'MenuItem',
		mount: (defaults) =>
			mountInProvider(defaults, <MenuItem onClick={noop}>One</MenuItem>),
		checks: {
			radius: {
				defaults: { MenuItem: { radius: 'full' } },
				slot: 'menu-item',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { MenuItem: { unstyled: true } },
				slot: 'menu-item',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { MenuItem: { className: 'from-provider' } },
				slot: 'menu-item',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'MenuGroup',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<MenuGroup label="Group">
					<MenuItem onClick={noop}>One</MenuItem>
				</MenuGroup>
			),
		checks: {
			unstyled: {
				defaults: { MenuGroup: { unstyled: true } },
				slot: 'menu-group-label',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { MenuGroup: { className: 'from-provider' } },
				slot: 'menu-group-label',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { MenuGroup: { wrapperClassName: 'from-provider' } },
				slot: 'menu-group',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'MenuSeparator',
		mount: (defaults) => mountInProvider(defaults, <MenuSeparator />),
		checks: {
			unstyled: {
				defaults: { MenuSeparator: { unstyled: true } },
				slot: 'menu-separator',
				lacksClasses: ['ms-my-1'],
			},
			className: {
				defaults: { MenuSeparator: { className: 'from-provider' } },
				slot: 'menu-separator',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Drawer',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Drawer isOpen onClose={noop} title="Title">
					Body
				</Drawer>
			),
		checks: {
			radius: {
				defaults: { Drawer: { radius: 'none' } },
				slot: 'drawer-panel',
				hasClasses: ['ms-rounded-l-none'],
			},
			className: {
				defaults: { Drawer: { className: 'from-provider' } },
				slot: 'drawer-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { Drawer: { panelClassName: 'from-provider' } },
				slot: 'drawer-panel',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Drawer: { headerClassName: 'from-provider' } },
				slot: 'drawer-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { Drawer: { footerClassName: 'from-provider' } },
				slot: 'drawer-footer',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { Drawer: { unstyled: true } },
				slot: 'drawer-panel',
				lacksClasses: ['ms-scheme'],
			},
			size: {
				defaults: { Drawer: { size: 'lg' } },
				slot: 'drawer-panel',
				hasClasses: ['ms-drawer-width-lg'],
			},
			side: {
				defaults: { Drawer: { side: 'left' } },
				slot: 'drawer-panel',
				hasClasses: ['ms-left-0'],
			},
			backdropClassName: {
				defaults: { Drawer: { backdropClassName: 'from-provider' } },
				slot: 'drawer-backdrop',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { Drawer: { closeButtonClassName: 'from-provider' } },
				slot: 'drawer-close',
				hasClasses: ['from-provider'],
			},
			minWidth: {
				defaults: { Drawer: { minWidth: 300 } },
				slot: 'drawer-resize-handle',
				hasAttributes: { 'aria-valuemin': '300' },
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<Drawer isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</Drawer>
					),
			},
			maxWidth: {
				defaults: { Drawer: { maxWidth: 500 } },
				slot: 'drawer-resize-handle',
				hasAttributes: { 'aria-valuemax': '500' },
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<Drawer isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</Drawer>
					),
			},
			resizeHandleClassName: {
				defaults: { Drawer: { resizeHandleClassName: 'from-provider' } },
				slot: 'drawer-resize-handle',
				hasClasses: ['from-provider'],
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<Drawer isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</Drawer>
					),
			},
		},
	}),
	defineRow({
		name: 'BottomSheet',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<BottomSheet isOpen onClose={noop} title="Title" expandable>
					Body
				</BottomSheet>
			),
		checks: {
			radius: {
				defaults: { BottomSheet: { radius: 'none' } },
				slot: 'bottom-sheet-panel',
				hasClasses: ['ms-rounded-t-none'],
			},
			className: {
				defaults: { BottomSheet: { className: 'from-provider' } },
				slot: 'bottom-sheet-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { BottomSheet: { panelClassName: 'from-provider' } },
				slot: 'bottom-sheet-panel',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { BottomSheet: { headerClassName: 'from-provider' } },
				slot: 'bottom-sheet-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { BottomSheet: { footerClassName: 'from-provider' } },
				slot: 'bottom-sheet-footer',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { BottomSheet: { unstyled: true } },
				slot: 'bottom-sheet-panel',
				lacksClasses: ['ms-scheme'],
			},
			height: {
				defaults: { BottomSheet: { height: 'fixed' } },
				slot: 'bottom-sheet-panel',
				hasClasses: ['ms-bottom-sheet-height-fixed'],
			},
			wideLayout: {
				defaults: { BottomSheet: { wideLayout: 'center' } },
				slot: 'bottom-sheet-panel',
				hasClasses: ['ms-modal-max-width-md'],
			},
			backdropClassName: {
				defaults: { BottomSheet: { backdropClassName: 'from-provider' } },
				slot: 'bottom-sheet-backdrop',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { BottomSheet: { closeButtonClassName: 'from-provider' } },
				slot: 'bottom-sheet-close',
				hasClasses: ['from-provider'],
			},
			expandButtonClassName: {
				defaults: { BottomSheet: { expandButtonClassName: 'from-provider' } },
				slot: 'bottom-sheet-expand',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Sidebar',
		mount: (defaults) => mountSidebar(defaults),
		checks: {
			overlayBelow: {
				defaults: { Sidebar: { overlayBelow: 'xl' } },
				slot: 'sidebar',
				hasClasses: ['ms-sidebar-column-xl'],
			},
			collapsed: {
				defaults: { Sidebar: { collapsed: 'icons' } },
				slot: 'sidebar',
				hasClasses: ['ms-sidebar-icons-width-left'],
				mount: (defaults) => mountSidebar(defaults, { isOpen: false }),
			},
			collapseBelow: {
				defaults: { Sidebar: { collapseBelow: 100_000 } },
				slot: 'sidebar',
				hasClasses: ['ms-sidebar-icons-width-left'],
				mount: (defaults) => mountSidebarCollapsingTo(defaults, 'icons', true),
			},
			railSize: {
				defaults: { Sidebar: { railSize: 'sm' } },
				slot: 'sidebar',
				hasClasses: ['ms-sidebar-rail-sm-width-left'],
				mount: (defaults) => mountSidebarCollapsingTo(defaults, 'rail', false),
			},
			collapsedTooltips: {
				defaults: { Sidebar: { collapsedTooltips: false } },
				slot: 'sidebar',
				hasClasses: ['ms-sidebar-icons-width-left'],
				mount: mountIconsSidebarWithoutTooltip,
			},
			side: {
				defaults: { Sidebar: { side: 'right' } },
				slot: 'sidebar',
				hasClasses: ['ms-border-l', 'ms-rounded-l-edge'],
			},
			radius: {
				defaults: { Sidebar: { radius: 'lg' } },
				slot: 'sidebar',
				hasClasses: ['ms-rounded-r-lg'],
			},
			className: {
				defaults: { Sidebar: { className: 'from-provider' } },
				slot: 'sidebar',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Sidebar: { headerClassName: 'from-provider' } },
				slot: 'sidebar-header',
				hasClasses: ['from-provider'],
			},
			contentClassName: {
				defaults: { Sidebar: { contentClassName: 'from-provider' } },
				slot: 'sidebar-content',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { Sidebar: { footerClassName: 'from-provider' } },
				slot: 'sidebar-footer',
				hasClasses: ['from-provider'],
			},
			overlayClassName: {
				defaults: { Sidebar: { overlayClassName: 'from-provider' } },
				slot: 'sidebar-overlay-panel',
				hasClasses: ['from-provider'],
				mount: mountOverlaySidebar,
			},
			backdropClassName: {
				defaults: { Sidebar: { backdropClassName: 'from-provider' } },
				slot: 'sidebar-overlay-backdrop',
				hasClasses: ['from-provider'],
				mount: mountOverlaySidebar,
			},
			closeButtonClassName: {
				defaults: { Sidebar: { closeButtonClassName: 'from-provider' } },
				slot: 'sidebar-overlay-close',
				hasClasses: ['from-provider'],
				mount: mountOverlaySidebar,
			},
			unstyled: {
				defaults: { Sidebar: { unstyled: true } },
				slot: 'sidebar',
				lacksClasses: ['ms-scheme'],
			},
			minWidth: {
				defaults: { Sidebar: { minWidth: 300 } },
				slot: 'sidebar-resize-handle',
				hasAttributes: { 'aria-valuemin': '300' },
				mount: (defaults) => mountSidebar(defaults, { onWidthChange: noop }),
			},
			maxWidth: {
				defaults: { Sidebar: { maxWidth: 400 } },
				slot: 'sidebar-resize-handle',
				hasAttributes: { 'aria-valuemax': '400' },
				mount: (defaults) => mountSidebar(defaults, { onWidthChange: noop }),
			},
			resizeHandleClassName: {
				defaults: { Sidebar: { resizeHandleClassName: 'from-provider' } },
				slot: 'sidebar-resize-handle',
				hasClasses: ['from-provider'],
				mount: (defaults) => mountSidebar(defaults, { onWidthChange: noop }),
			},
		},
	}),
	defineRow({
		name: 'SidebarLink',
		mount: (defaults) =>
			mountSidebarEntry(
				defaults,
				<SidebarLink href="/" icon="ms-icon-check">
					Inbox
				</SidebarLink>
			),
		checks: {
			radius: {
				defaults: { SidebarLink: { radius: 'none' } },
				slot: 'sidebar-link',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { SidebarLink: { unstyled: true } },
				slot: 'sidebar-link',
				lacksClasses: ['ms-text-sm'],
			},
			className: {
				defaults: { SidebarLink: { className: 'from-provider' } },
				slot: 'sidebar-link',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'SidebarButton',
		mount: (defaults) =>
			mountSidebarEntry(
				defaults,
				<SidebarButton icon="ms-icon-check">Search</SidebarButton>
			),
		checks: {
			radius: {
				defaults: { SidebarButton: { radius: 'none' } },
				slot: 'sidebar-button',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { SidebarButton: { unstyled: true } },
				slot: 'sidebar-button',
				lacksClasses: ['ms-text-sm'],
			},
			className: {
				defaults: { SidebarButton: { className: 'from-provider' } },
				slot: 'sidebar-button',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'SidebarMenu',
		mount: mountSidebarMenu,
		checks: {
			side: {
				defaults: { SidebarMenu: { side: 'top' } },
				slot: 'sidebar-menu-panel',
				placements: ['top-end'],
			},
			align: {
				defaults: { SidebarMenu: { align: 'start' } },
				slot: 'sidebar-menu-panel',
				placements: ['right-start'],
			},
			panelClassName: {
				defaults: { SidebarMenu: { panelClassName: 'from-provider' } },
				slot: 'sidebar-menu-panel',
				hasClasses: ['from-provider'],
			},
			radius: {
				defaults: { SidebarMenu: { radius: 'none' } },
				slot: 'sidebar-menu-button',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { SidebarMenu: { unstyled: true } },
				slot: 'sidebar-menu-button',
				lacksClasses: ['ms-text-sm'],
			},
			className: {
				defaults: { SidebarMenu: { className: 'from-provider' } },
				slot: 'sidebar-menu-button',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'SidebarSection',
		mount: (defaults) =>
			mountSidebarEntry(
				defaults,
				<SidebarSection title="Projects">Body</SidebarSection>
			),
		checks: {
			unstyled: {
				defaults: { SidebarSection: { unstyled: true } },
				slot: 'sidebar-section-title',
				lacksClasses: ['ms-font-semibold'],
			},
			className: {
				defaults: { SidebarSection: { className: 'from-provider' } },
				slot: 'sidebar-section',
				hasClasses: ['from-provider'],
			},
			titleClassName: {
				defaults: { SidebarSection: { titleClassName: 'from-provider' } },
				slot: 'sidebar-section-title',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'SidebarToggle',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<SidebarProvider isOpen onOpenChange={noop}>
					<SidebarToggle />
				</SidebarProvider>
			),
		checks: {
			size: {
				defaults: { SidebarToggle: { size: 'lg' } },
				slot: 'sidebar-toggle',
				hasClasses: ['ms-p-3'],
			},
			className: {
				defaults: { SidebarToggle: { className: 'from-provider' } },
				slot: 'sidebar-toggle',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { SidebarToggle: { unstyled: true } },
				slot: 'sidebar-toggle',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { SidebarToggle: { variant: 'solid' } },
				slot: 'sidebar-toggle',
				hasClasses: ['ms-bg-neutral'],
			},
			color: {
				defaults: { SidebarToggle: { color: 'danger' } },
				slot: 'sidebar-toggle',
				hasClasses: ['ms-text-danger-ink'],
			},
			radius: {
				defaults: { SidebarToggle: { radius: 'full' } },
				slot: 'sidebar-toggle',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'SidePanel',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<SidePanel isOpen onClose={noop} title="Title" footer="Foot">
					Body
				</SidePanel>
			),
		checks: {
			radius: {
				defaults: { SidePanel: { radius: 'none' } },
				slot: 'side-panel',
				hasClasses: ['ms-rounded-l-none'],
			},
			className: {
				defaults: { SidePanel: { className: 'from-provider' } },
				slot: 'side-panel-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { SidePanel: { panelClassName: 'from-provider' } },
				slot: 'side-panel',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { SidePanel: { headerClassName: 'from-provider' } },
				slot: 'side-panel-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { SidePanel: { footerClassName: 'from-provider' } },
				slot: 'side-panel-footer',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { SidePanel: { unstyled: true } },
				slot: 'side-panel',
				lacksClasses: ['ms-scheme'],
			},
			size: {
				defaults: { SidePanel: { size: 'lg' } },
				slot: 'side-panel',
				hasClasses: ['ms-side-panel-width-lg'],
			},
			side: {
				defaults: { SidePanel: { side: 'left' } },
				slot: 'side-panel',
				hasClasses: ['ms-rounded-r-edge'],
			},
			overlayBelow: {
				defaults: { SidePanel: { overlayBelow: 'never' } },
				slot: 'side-panel',
				hasClasses: ['ms-sticky'],
			},
			collapseIcon: {
				defaults: { SidePanel: { collapseIcon: 'i-from-provider' } },
				slot: 'icon-button-icon',
				hasClasses: ['i-from-provider'],
			},
			collapseButtonClassName: {
				defaults: { SidePanel: { collapseButtonClassName: 'from-provider' } },
				slot: 'side-panel-collapse',
				hasClasses: ['from-provider'],
			},
			minWidth: {
				defaults: { SidePanel: { minWidth: 300 } },
				slot: 'side-panel-resize-handle',
				hasAttributes: { 'aria-valuemin': '300' },
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<SidePanel isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</SidePanel>
					),
			},
			maxWidth: {
				defaults: { SidePanel: { maxWidth: 500 } },
				slot: 'side-panel-resize-handle',
				hasAttributes: { 'aria-valuemax': '500' },
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<SidePanel isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</SidePanel>
					),
			},
			resizeHandleClassName: {
				defaults: { SidePanel: { resizeHandleClassName: 'from-provider' } },
				slot: 'side-panel-resize-handle',
				hasClasses: ['from-provider'],
				mount: (defaults) =>
					mountInProvider(
						defaults,
						<SidePanel isOpen onClose={noop} title="Title" onWidthChange={noop}>
							Body
						</SidePanel>
					),
			},
		},
	}),
	defineRow({
		name: 'Toolbar',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Toolbar aria-label="Tools">
					<button>One</button>
				</Toolbar>
			),
		checks: {
			orientation: {
				defaults: { Toolbar: { orientation: 'vertical' } },
				slot: 'toolbar',
				hasClasses: ['ms-flex-col'],
			},
			unstyled: {
				defaults: { Toolbar: { unstyled: true } },
				slot: 'toolbar',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { Toolbar: { className: 'from-provider' } },
				slot: 'toolbar',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'AppBar',
		mount: (defaults) =>
			mountInProvider(defaults, <AppBar start="S" title="T" end="E" />),
		checks: {
			size: {
				defaults: { AppBar: { size: 'md' } },
				slot: 'app-bar',
				hasClasses: ['ms-min-h-12'],
			},
			stackBelow: {
				defaults: { AppBar: { stackBelow: 'lg' } },
				slot: 'app-bar',
				hasClasses: ['ms-app-bar-stack-lg'],
			},
			startClassName: {
				defaults: { AppBar: { startClassName: 'from-provider' } },
				slot: 'app-bar-start',
				hasClasses: ['from-provider'],
			},
			titleClassName: {
				defaults: { AppBar: { titleClassName: 'from-provider' } },
				slot: 'app-bar-title',
				hasClasses: ['from-provider'],
			},
			endClassName: {
				defaults: { AppBar: { endClassName: 'from-provider' } },
				slot: 'app-bar-end',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { AppBar: { unstyled: true } },
				slot: 'app-bar',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { AppBar: { className: 'from-provider' } },
				slot: 'app-bar',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'NavRail',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<NavRail aria-label="Main">
					<NavRailLink href="/" icon="ms-icon-check">
						Home
					</NavRailLink>
				</NavRail>
			),
		checks: {
			unstyled: {
				defaults: { NavRail: { unstyled: true } },
				slot: 'nav-rail',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { NavRail: { className: 'from-provider' } },
				slot: 'nav-rail',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'NavRailButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<NavRail aria-label="Main">
					<NavRailButton icon="ms-icon-check">More</NavRailButton>
				</NavRail>
			),
		checks: {
			radius: {
				defaults: { NavRailButton: { radius: 'none' } },
				slot: 'nav-rail-button-pill',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { NavRailButton: { unstyled: true } },
				slot: 'nav-rail-button',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { NavRailButton: { className: 'from-provider' } },
				slot: 'nav-rail-button',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'NavRailMenu',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<NavRail aria-label="Main">
					<NavRailMenu icon="ms-icon-check" label="Account">
						<MenuItem onClick={noop}>Profile</MenuItem>
					</NavRailMenu>
				</NavRail>
			);
			act(() => {
				fireEvent.click(screen.getByRole('button', { name: 'Account' }));
			});
		},
		checks: {
			side: {
				defaults: { NavRailMenu: { side: 'top' } },
				slot: 'nav-rail-menu-panel',
				placements: ['top-end'],
			},
			align: {
				defaults: { NavRailMenu: { align: 'start' } },
				slot: 'nav-rail-menu-panel',
				placements: ['right-start'],
			},
			panelClassName: {
				defaults: { NavRailMenu: { panelClassName: 'from-provider' } },
				slot: 'nav-rail-menu-panel',
				hasClasses: ['from-provider'],
			},
			radius: {
				defaults: { NavRailMenu: { radius: 'none' } },
				slot: 'nav-rail-menu-button-pill',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { NavRailMenu: { unstyled: true } },
				slot: 'nav-rail-menu-button',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { NavRailMenu: { className: 'from-provider' } },
				slot: 'nav-rail-menu-button',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'NavRailLink',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<NavRail aria-label="Main">
					<NavRailLink href="/" icon="ms-icon-check">
						Home
					</NavRailLink>
				</NavRail>
			),
		checks: {
			radius: {
				defaults: { NavRailLink: { radius: 'none' } },
				slot: 'nav-rail-link-pill',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { NavRailLink: { unstyled: true } },
				slot: 'nav-rail-link',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { NavRailLink: { className: 'from-provider' } },
				slot: 'nav-rail-link',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'TabBar',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<TabBar aria-label="Main">
					<TabBarLink href="/" icon="ms-icon-check">
						Home
					</TabBarLink>
				</TabBar>
			),
		checks: {
			unstyled: {
				defaults: { TabBar: { unstyled: true } },
				slot: 'tab-bar',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { TabBar: { className: 'from-provider' } },
				slot: 'tab-bar',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'TabBarButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<TabBar aria-label="Main">
					<TabBarButton icon="ms-icon-check">More</TabBarButton>
				</TabBar>
			),
		checks: {
			radius: {
				defaults: { TabBarButton: { radius: 'none' } },
				slot: 'tab-bar-button-pill',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { TabBarButton: { unstyled: true } },
				slot: 'tab-bar-button',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { TabBarButton: { className: 'from-provider' } },
				slot: 'tab-bar-button',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'TabBarLink',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<TabBar aria-label="Main">
					<TabBarLink href="/" icon="ms-icon-check">
						Home
					</TabBarLink>
				</TabBar>
			),
		checks: {
			radius: {
				defaults: { TabBarLink: { radius: 'none' } },
				slot: 'tab-bar-link-pill',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { TabBarLink: { unstyled: true } },
				slot: 'tab-bar-link',
				lacksClasses: ['ms-text-xs'],
			},
			className: {
				defaults: { TabBarLink: { className: 'from-provider' } },
				slot: 'tab-bar-link',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'ThemeToggle',
		mount: (defaults) => mountInProvider(defaults, <ThemeToggle />),
		checks: {
			size: {
				defaults: { ThemeToggle: { size: 'lg' } },
				slot: 'theme-toggle',
				hasClasses: ['ms-p-3'],
			},
			radius: {
				defaults: { ThemeToggle: { radius: 'none' } },
				slot: 'theme-toggle',
				hasClasses: ['ms-rounded-none'],
			},
			variant: {
				defaults: { ThemeToggle: { variant: 'solid' } },
				slot: 'theme-toggle',
				hasClasses: ['ms-bg-neutral'],
			},
			unstyled: {
				defaults: { ThemeToggle: { unstyled: true } },
				slot: 'theme-toggle',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { ThemeToggle: { className: 'from-provider' } },
				slot: 'theme-toggle',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Alert',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Alert title="Title" actions={<button>Go</button>} onDismiss={noop}>
					Body
				</Alert>
			),
		checks: {
			tone: {
				defaults: { Alert: { tone: 'danger' } },
				slot: 'alert',
				hasClasses: ['ms-border-danger-border'],
			},
			radius: {
				defaults: { Alert: { radius: 'none' } },
				slot: 'alert',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Alert: { unstyled: true } },
				slot: 'alert',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { Alert: { className: 'from-provider' } },
				slot: 'alert',
				hasClasses: ['from-provider'],
			},
			titleClassName: {
				defaults: { Alert: { titleClassName: 'from-provider' } },
				slot: 'alert-title',
				hasClasses: ['from-provider'],
			},
			actionsClassName: {
				defaults: { Alert: { actionsClassName: 'from-provider' } },
				slot: 'alert-actions',
				hasClasses: ['from-provider'],
			},
			dismissButtonClassName: {
				defaults: { Alert: { dismissButtonClassName: 'from-provider' } },
				slot: 'alert-dismiss',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Notice',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Notice actions={<button>Go</button>} onDismiss={noop}>
					Body
				</Notice>
			),
		checks: {
			tone: {
				defaults: { Notice: { tone: 'danger' } },
				slot: 'notice',
				hasClasses: ['ms-notice-border-danger'],
			},
			radius: {
				defaults: { Notice: { radius: 'none' } },
				slot: 'notice',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Notice: { unstyled: true } },
				slot: 'notice',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { Notice: { className: 'from-provider' } },
				slot: 'notice',
				hasClasses: ['from-provider'],
			},
			contentClassName: {
				defaults: { Notice: { contentClassName: 'from-provider' } },
				slot: 'notice-content',
				hasClasses: ['from-provider'],
			},
			actionsClassName: {
				defaults: { Notice: { actionsClassName: 'from-provider' } },
				slot: 'notice-actions',
				hasClasses: ['from-provider'],
			},
			dismissButtonClassName: {
				defaults: { Notice: { dismissButtonClassName: 'from-provider' } },
				slot: 'notice-dismiss',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Avatar',
		mount: (defaults) => mountInProvider(defaults, <Avatar name="Ada" />),
		checks: {
			size: {
				defaults: { Avatar: { size: 'lg' } },
				slot: 'avatar',
				hasClasses: ['ms-h-12'],
			},
			color: {
				defaults: { Avatar: { color: 'danger' } },
				slot: 'avatar',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { Avatar: { radius: 'none' } },
				slot: 'avatar',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Avatar: { unstyled: true } },
				slot: 'avatar',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { Avatar: { className: 'from-provider' } },
				slot: 'avatar',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Badge',
		mount: (defaults) => mountInProvider(defaults, <Badge>New</Badge>),
		checks: {
			color: {
				defaults: { Badge: { color: 'danger' } },
				slot: 'badge',
				hasClasses: ['ms-badge-subtle-danger'],
			},
			variant: {
				defaults: { Badge: { variant: 'solid' } },
				slot: 'badge',
				hasClasses: ['ms-badge-solid-primary'],
			},
			size: {
				defaults: { Badge: { size: 'lg' } },
				slot: 'badge',
				hasClasses: ['ms-text-lg'],
			},
			shape: {
				defaults: { Badge: { shape: 'count' } },
				slot: 'badge',
				hasClasses: ['ms-min-w-5'],
			},
			radius: {
				defaults: { Badge: { radius: 'none' } },
				slot: 'badge',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Badge: { unstyled: true } },
				slot: 'badge',
				lacksClasses: ['ms-scheme'],
			},
			className: {
				defaults: { Badge: { className: 'from-provider' } },
				slot: 'badge',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Highlight',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Highlight text="Hello world" ranges={[0, 5]} />
			),
		checks: {
			radius: {
				defaults: { Highlight: { radius: 'none' } },
				slot: 'highlight-mark',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Highlight: { unstyled: true } },
				slot: 'highlight-mark',
				lacksClasses: ['ms-bg-highlight'],
			},
			markClassName: {
				defaults: { Highlight: { markClassName: 'from-provider' } },
				slot: 'highlight-mark',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Chip',
		mount: (defaults) => mountInProvider(defaults, <Chip pressed>Go</Chip>),
		checks: {
			size: {
				defaults: { Chip: { size: 'lg' } },
				slot: 'chip',
				hasClasses: ['ms-px-4'],
			},
			radius: {
				defaults: { Chip: { radius: 'none' } },
				slot: 'chip',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Chip: { unstyled: true } },
				slot: 'chip',
				lacksClasses: ['ms-border'],
			},
			className: {
				defaults: { Chip: { className: 'from-provider' } },
				slot: 'chip',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'SegmentedControl',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<SegmentedControl
					legend="View"
					options={[{ value: 'list', label: 'List', icon: 'ms-icon-info' }]}
					value="list"
					onChange={() => {}}
				/>
			),
		checks: {
			size: {
				defaults: { SegmentedControl: { size: 'lg' } },
				slot: 'segmented-control-option',
				hasClasses: ['ms-px-5'],
			},
			radius: {
				defaults: { SegmentedControl: { radius: 'none' } },
				slot: 'segmented-control-track',
				hasClasses: ['ms-rounded-none'],
			},
			fullWidth: {
				defaults: { SegmentedControl: { fullWidth: true } },
				slot: 'segmented-control',
				hasClasses: ['ms-w-full'],
			},
			labelVisibility: {
				defaults: { SegmentedControl: { labelVisibility: 'wide' } },
				slot: 'segmented-control-label',
				hasClasses: ['ms-segmented-control-wide-label'],
			},
			unstyled: {
				defaults: { SegmentedControl: { unstyled: true } },
				slot: 'segmented-control-track',
				lacksClasses: ['ms-bg-neutral-soft'],
			},
			className: {
				defaults: { SegmentedControl: { className: 'from-provider' } },
				slot: 'segmented-control',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Kbd',
		mount: (defaults) => mountInProvider(defaults, <Kbd>K</Kbd>),
		checks: {
			size: {
				defaults: { Kbd: { size: 'lg' } },
				slot: 'kbd',
				hasClasses: ['ms-px-3'],
			},
			radius: {
				defaults: { Kbd: { radius: 'none' } },
				slot: 'kbd',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Kbd: { unstyled: true } },
				slot: 'kbd',
				lacksClasses: ['ms-kbd'],
			},
			className: {
				defaults: { Kbd: { className: 'from-provider' } },
				slot: 'kbd',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Spinner',
		mount: async (defaults) => {
			mountInProvider(defaults, <Spinner label="Wait" />);
			await screen.findByText('Wait');
		},
		checks: {
			size: {
				defaults: { Spinner: { size: 'lg' } },
				slot: 'spinner',
				hasClasses: ['ms-text-base'],
			},
			shape: {
				defaults: { Spinner: { shape: 'ring' } },
				slot: 'spinner-icon',
				hasClasses: ['ms-spinner-ring'],
			},
			unstyled: {
				defaults: { Spinner: { unstyled: true } },
				slot: 'spinner',
				lacksClasses: ['ms-inline-flex'],
			},
			className: {
				defaults: { Spinner: { className: 'from-provider' } },
				slot: 'spinner',
				hasClasses: ['from-provider'],
			},
			iconClassName: {
				defaults: { Spinner: { iconClassName: 'from-provider' } },
				slot: 'spinner-icon',
				hasClasses: ['from-provider'],
			},
			labelClassName: {
				defaults: { Spinner: { labelClassName: 'from-provider' } },
				slot: 'spinner-label',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Toaster',
		mount: async (defaults) => {
			mountInProvider(defaults, <Toaster />);
			act(() => {
				toast('Saved', {
					description: 'All good',
					action: { label: 'Undo', onClick: noop },
				});
			});
			await screen.findByText('Saved');
		},
		checks: {
			position: {
				defaults: { Toaster: { position: 'top-center' } },
				slot: 'toaster',
				hasClasses: ['ms-toaster-top', 'ms-toaster-center'],
			},
			radius: {
				defaults: { Toaster: { radius: 'none' } },
				slot: 'toaster-content',
				hasClasses: ['ms-rounded-none'],
			},
			unstyled: {
				defaults: { Toaster: { unstyled: true } },
				slot: 'toaster-content',
				lacksClasses: ['ms-border'],
			},
			className: {
				defaults: { Toaster: { className: 'from-provider' } },
				slot: 'toaster',
				hasClasses: ['from-provider'],
			},
			toastClassName: {
				defaults: { Toaster: { toastClassName: 'from-provider' } },
				slot: 'toaster-item',
				hasClasses: ['from-provider'],
			},
		},
	}),
];

beforeEach(() => {
	useToastStore.getState().resetToasts();
	installExitTransition();
	vi.mocked(useFloating).mockClear();
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('component defaults reach the component', () => {
	describe.each(ROWS)('$name', (row) => {
		test.each(Object.entries(row.checks))(
			'should apply the %s default',
			async (propName, check) => {
				expect(Object.keys(check.defaults[row.name] ?? {})).toEqual([propName]);

				await (check.mount ?? row.mount)(check.defaults);

				const element = findSlot(document.body, check.slot);
				for (const className of check.hasClasses ?? []) {
					expect(element).toHaveClass(className);
				}
				for (const className of check.lacksClasses ?? []) {
					expect(element).not.toHaveClass(className);
				}
				for (const placement of check.placements ?? []) {
					expect(
						vi
							.mocked(useFloating)
							.mock.calls.map(([options]) => options?.placement)
					).toContain(placement);
				}
				for (const selector of check.lacksDescendants ?? []) {
					expect(element.querySelector(selector)).toBeNull();
				}
				for (const [name, value] of Object.entries(check.hasAttributes ?? {})) {
					expect(element).toHaveAttribute(name, value);
				}
			}
		);
	});
});

type CoveredComponentName = (typeof ROWS)[number]['name'];

/** Exports that are not a visual component of their own, with the reason they have no entry. */
const EXPORTS_WITHOUT_DEFAULTS: Readonly<Record<string, string>> = {
	ClientOnly: 'renders its children only on the client, no element',
	ModalFooter: 'portals its children into the footer of the dialog, no element',
	ModalProvider: 'mounts the modal root, no element',
	SidebarProvider: 'holds the state the sidebar parts share, no element',
	ToastProvider:
		'deprecated wrapper: it renders a Toaster, which follows the Toaster entry',
	UIProvider: 'it is the provider that holds the defaults',
};

const PASCAL_CASE_NAME = /^[A-Z][a-z]/;

describe('component defaults entries', () => {
	test('should have a row for every key of UIComponentDefaults', () => {
		expectTypeOf<
			Exclude<keyof UIComponentDefaults, CoveredComponentName>
		>().toEqualTypeOf<never>();
		expectTypeOf<
			Exclude<CoveredComponentName, keyof UIComponentDefaults>
		>().toEqualTypeOf<never>();
		expect(ROWS.length).toBeGreaterThan(0);
	});

	test('should have an entry for every exported visual component', () => {
		const exportedComponentNames = Object.keys(components).filter(
			(exportName) => PASCAL_CASE_NAME.test(exportName)
		);
		const entryNames = exportedComponentNames.filter(
			(exportName) => !(exportName in EXPORTS_WITHOUT_DEFAULTS)
		);

		expect(entryNames.sort()).toEqual(ROWS.map((row) => row.name).sort());
	});

	test('should list only exports that exist among the exclusions', () => {
		for (const exportName of Object.keys(EXPORTS_WITHOUT_DEFAULTS)) {
			expect(Object.keys(components)).toContain(exportName);
		}
	});
});

describe('main parts', () => {
	test('should list the main parts of every component that takes defaults', () => {
		expect(Object.keys(MAIN_PARTS).sort()).toEqual(
			ROWS.map((row) => row.name).sort()
		);
	});

	test.each(ROWS)(
		'should land the class prop of each main part of $name on the element that carries its slot',
		(row) => {
			const checksByProp = new Map<
				string,
				{ slot: string; hasClasses?: readonly string[] }
			>(Object.entries(row.checks));

			const faulty = Object.entries(MAIN_PARTS[row.name])
				.filter(([slot, classProp]) => {
					const check = checksByProp.get(classProp);
					const isKnownSlot = (UI_SLOT_NAMES as readonly string[]).includes(
						slot
					);
					return (
						!isKnownSlot ||
						check?.slot !== slot ||
						(check.hasClasses?.length ?? 0) === 0
					);
				})
				.map(([slot]) => slot);

			expect(faulty).toEqual([]);
		}
	);
});
