import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Alert } from '#components/alert/alert';
import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { CharacterCount } from '#components/character_count/character_count';
import { Drawer } from '#components/drawer/drawer';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { installExitTransition } from '#components/shared/exit_test_style';
import { SidePanel } from '#components/side_panel/side_panel';
import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { SplitButton } from '#components/split_button/split_button';
import { Textarea } from '#components/textarea/textarea';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { UIProvider } from '#components/ui_provider/ui_provider';

beforeEach(() => installExitTransition());

const LEAK = 'leaked-default';

function noop() {}

function findSlot(slotName: string): HTMLElement {
	const element = document.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

describe('internal compositions ignore the defaults of their own type', () => {
	test('should not apply the Button defaults to the main half of a SplitButton', () => {
		render(
			<UIProvider components={{ Button: { className: LEAK, size: 'lg' } }}>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(findSlot('split-button-main')).not.toHaveClass(LEAK);
		expect(findSlot('split-button-main')).not.toHaveClass('ms-py-3');
	});

	test('should not apply the IconButton defaults to the chevron of a SplitButton', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK, size: 'lg' } }}>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(findSlot('split-button-trigger')).not.toHaveClass(LEAK);
		expect(findSlot('split-button-trigger')).not.toHaveClass('ms-p-3');
	});

	test('should not apply the IconButton defaults to the button of a ThemeToggle', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK } }}>
				<ThemeToggle />
			</UIProvider>
		);

		expect(screen.getByRole('button')).not.toHaveClass(LEAK);
	});

	test('should not apply the Tooltip defaults to the tooltip of an IconButton', () => {
		render(
			<UIProvider components={{ Tooltip: { panelClassName: LEAK } }}>
				<IconButton icon="ms-icon-check" aria-label="Save" tooltip />
			</UIProvider>
		);
		act(() => {
			fireEvent.pointerEnter(findSlot('tooltip'));
		});

		expect(findSlot('tooltip-panel')).not.toHaveClass(LEAK);
	});

	test('should still apply the IconButton defaults to a standalone IconButton', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK } }}>
				<IconButton icon="ms-icon-check" aria-label="Save" />
			</UIProvider>
		);

		expect(findSlot('icon-button')).toHaveClass(LEAK);
	});

	test('should still apply the Button defaults to a standalone Button next to a SplitButton', () => {
		render(
			<UIProvider components={{ Button: { className: LEAK } }}>
				<Button>Alone</Button>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(screen.getByRole('button', { name: 'Alone' })).toHaveClass(LEAK);
	});

	test('should not apply the IconButton defaults to the close button of a Modal', async () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK, size: 'lg' } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByRole('dialog');

		expect(findSlot('modal-close')).not.toHaveClass(LEAK);
		expect(findSlot('modal-close')).not.toHaveClass('ms-p-3');
	});

	test('should not apply the Button or IconButton defaults to the parts of a ConfirmModal', async () => {
		render(
			<UIProvider
				components={{
					Button: { className: LEAK, size: 'lg' },
					IconButton: { className: LEAK },
				}}
			>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void ConfirmModal.call({ title: 'Sure?' });
		});
		await screen.findByRole('alertdialog');

		for (const slotName of [
			'confirm-modal-confirm',
			'confirm-modal-cancel',
			'confirm-modal-close',
		]) {
			expect(findSlot(slotName)).not.toHaveClass(LEAK);
		}
		expect(findSlot('confirm-modal-confirm')).not.toHaveClass('ms-py-3');
	});

	test('should style the buttons of a ConfirmModal with the ConfirmModal defaults', async () => {
		render(
			<UIProvider
				components={{
					ConfirmModal: {
						confirmButtonClassName: 'confirm-class',
						cancelButtonClassName: 'cancel-class',
						closeButtonClassName: 'close-class',
					},
				}}
			>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void ConfirmModal.call({ title: 'Sure?' });
		});
		await screen.findByRole('alertdialog');

		expect(findSlot('confirm-modal-confirm')).toHaveClass('confirm-class');
		expect(findSlot('confirm-modal-cancel')).toHaveClass('cancel-class');
		expect(findSlot('confirm-modal-close')).toHaveClass('close-class');
	});

	test('should not apply the CharacterCount defaults to the counter of an Input or a Textarea', () => {
		render(
			<UIProvider components={{ CharacterCount: { className: LEAK } }}>
				<Input label="Name" showCharCount maxLength={10} />
				<Textarea label="Notes" showCharCount maxLength={10} />
				<CharacterCount current={1} max={5} />
			</UIProvider>
		);

		expect(findSlot('input-character-count')).not.toHaveClass(LEAK);
		expect(findSlot('textarea-character-count')).not.toHaveClass(LEAK);
		expect(findSlot('character-count')).toHaveClass(LEAK);
	});

	test('should not apply the Menu defaults to the menu of a SplitButton', () => {
		render(
			<UIProvider
				components={{ Menu: { className: LEAK, panelClassName: LEAK } }}
			>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More menu"
				>
					Go
				</SplitButton>
				<Menu trigger={<button>Open</button>}>
					<MenuItem onClick={noop}>One</MenuItem>
				</Menu>
			</UIProvider>
		);
		act(() => {
			fireEvent.click(screen.getByRole('button', { name: 'More menu' }));
		});

		expect(findSlot('split-button-menu')).not.toHaveClass(LEAK);
		expect(findSlot('split-button-menu-panel')).not.toHaveClass(LEAK);
		expect(findSlot('menu')).toHaveClass(LEAK);
	});

	test('should not apply the IconButton defaults to the close, expand and collapse buttons of the dialogs', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK } }}>
				<Drawer isOpen onClose={noop} title="Drawer">
					Body
				</Drawer>
				<BottomSheet isOpen onClose={noop} title="Sheet" expandable>
					Body
				</BottomSheet>
				<SidePanel isOpen onClose={noop} title="Panel">
					Body
				</SidePanel>
			</UIProvider>
		);

		for (const slotName of [
			'drawer-close',
			'bottom-sheet-close',
			'bottom-sheet-expand',
			'side-panel-collapse',
		]) {
			expect(findSlot(slotName)).not.toHaveClass(LEAK);
		}
	});

	test('should not apply the IconButton defaults to the dismiss button of an Alert or a toast', async () => {
		render(
			<UIProvider
				components={{
					IconButton: { className: LEAK },
					Button: { className: LEAK },
				}}
			>
				<Alert onDismiss={noop}>Body</Alert>
				<Toaster />
			</UIProvider>
		);
		act(() => {
			toast('Saved', { action: { label: 'Undo', onClick: noop } });
		});
		await screen.findByText('Saved');

		expect(findSlot('alert-dismiss')).not.toHaveClass(LEAK);
		expect(findSlot('toaster-dismiss')).not.toHaveClass(LEAK);
		expect(findSlot('toaster-action')).not.toHaveClass(LEAK);
	});

	test('should not apply the IconButton or Drawer defaults to the parts of a Sidebar', async () => {
		vi.stubGlobal('matchMedia', () => ({
			matches: false,
			addEventListener: noop,
			removeEventListener: noop,
		}));
		render(
			<UIProvider
				components={{
					IconButton: { className: LEAK },
					Drawer: { panelClassName: LEAK, closeButtonClassName: LEAK },
				}}
			>
				<SidebarProvider isOpen onOpenChange={noop}>
					<SidebarToggle />
					<Sidebar label="Main">Body</Sidebar>
				</SidebarProvider>
			</UIProvider>
		);
		fireEvent.click(findSlot('sidebar-toggle'));
		await screen.findByRole('dialog');

		for (const slotName of [
			'sidebar-toggle',
			'sidebar-overlay-panel',
			'sidebar-overlay-close',
		]) {
			expect(findSlot(slotName)).not.toHaveClass(LEAK);
		}
		vi.unstubAllGlobals();
	});
});
