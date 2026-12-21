import {
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { InModalExample } from '#components/context_menu/examples/in_modal.example';
import { KeyboardExample } from '#components/context_menu/examples/keyboard.example';
import { UnstyledExample } from '#components/context_menu/examples/unstyled.example';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import {
	expectFocusOn,
	expectMenuReachableInDialog,
	getPortalScope,
	pressKeysAndExpectFocusInDialog,
	waitForDialogOpen,
	waitForMenuReady,
	waitForRemoval,
} from '#testing/play_helpers.ts';

const TAB = '{Tab}';
const SHIFT_TAB = '{Shift>}{Tab}{/Shift}';
const POINTER_OFFSET = 10;
const UNSTYLED_CURSOR_POSITION = 100;

describe('ContextMenu', () => {
	it('should open on the first item when the context menu key is pressed on the focused area', async () => {
		const { container } = render(<KeyboardExample />);
		const body = getPortalScope(container);
		const region = screen.getByRole('region', { name: 'File, keyboard' });

		await userEvent.tab();
		await expectFocusOn(region);

		fireEvent.contextMenu(region, { clientX: 0, clientY: 0 });

		const menu = await body.findByRole('menu', { name: 'File actions' });
		await waitFor(() => expectFocusOn(within(menu).getByText('Edit')));
		expect(menu).toHaveAccessibleName('File actions');
	});

	it('should close the menu inside a modal on Tab and keep focus in the dialog', async () => {
		const { container } = render(
			<>
				<ModalProvider />
				<InModalExample />
			</>
		);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		const dialog = await body.findByRole('dialog', { name: 'File area' });
		await waitForDialogOpen(dialog);
		const region = within(dialog).getByRole('region', { name: 'File' });

		const openMenu = async () => {
			const { left, top } = region.getBoundingClientRect();
			fireEvent.contextMenu(region, {
				clientX: left + POINTER_OFFSET,
				clientY: top + POINTER_OFFSET,
			});
			const menu = await body.findByRole('menu', { name: 'File actions' });
			await waitForMenuReady(menu);
			return menu;
		};

		await expectMenuReachableInDialog(await openMenu(), dialog);

		const expectKeysCloseMenuAndKeepFocus = async (keys: string) => {
			await pressKeysAndExpectFocusInDialog(dialog, keys);
			await waitForRemoval(() => body.queryByRole('menu'));
		};

		await expectKeysCloseMenuAndKeepFocus(TAB);
		await openMenu();
		await expectKeysCloseMenuAndKeepFocus(SHIFT_TAB);
		expect(body.queryByRole('menu')).toBeNull();
	});

	it('should apply its own classes to the panel when it is unstyled', async () => {
		const { container } = render(<UnstyledExample />);
		const body = getPortalScope(container);
		const region = screen.getByRole('region', { name: 'File, unstyled' });

		fireEvent.contextMenu(region, {
			clientX: UNSTYLED_CURSOR_POSITION,
			clientY: UNSTYLED_CURSOR_POSITION,
		});

		const menu = await body.findByRole('menu', { name: 'File actions' });
		expect(menu).toHaveClass('bg-indigo-950');
		expect(within(menu).getByRole('menuitem', { name: 'Edit' })).toBeVisible();
	});
});
