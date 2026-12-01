import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';

import { Button } from '#components/button/button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { Popover } from '#components/popover/popover';
import { installExitTransition } from '#components/shared/exit_test_style';
import { Toolbar } from '#components/toolbar/toolbar';
import { Tooltip } from '#components/tooltip/tooltip';
import { UIProvider } from '#components/ui_provider/ui_provider';

const APP_DEFAULT = 'app-default';

beforeEach(() => installExitTransition());

function noop() {}

describe('components the app composes read their own defaults', () => {
	test('should apply the Button defaults to a Button the app puts in a Toolbar', () => {
		render(
			<UIProvider
				components={{
					Button: { className: APP_DEFAULT },
					Toolbar: { className: 'toolbar-default' },
				}}
			>
				<Toolbar aria-label="Tools">
					<Button>Bold</Button>
				</Toolbar>
			</UIProvider>
		);

		expect(screen.getByRole('button', { name: 'Bold' })).toHaveClass(
			APP_DEFAULT
		);
		expect(screen.getByRole('toolbar')).toHaveClass('toolbar-default');
		expect(screen.getByRole('toolbar')).not.toHaveClass(APP_DEFAULT);
	});

	test('should apply the MenuItem defaults to a MenuItem the app puts in a Menu', () => {
		render(
			<UIProvider
				components={{
					MenuItem: { className: APP_DEFAULT },
					Menu: { panelClassName: 'panel-default' },
				}}
			>
				<Menu trigger={<button>Open</button>}>
					<MenuItem onClick={noop}>One</MenuItem>
				</Menu>
			</UIProvider>
		);
		act(() => {
			fireEvent.click(screen.getByRole('button', { name: 'Open' }));
		});

		expect(screen.getByRole('menuitem', { name: 'One' })).toHaveClass(
			APP_DEFAULT
		);
		expect(screen.getByRole('menu')).toHaveClass('panel-default');
		expect(screen.getByRole('menu')).not.toHaveClass(APP_DEFAULT);
	});

	test('should let a Button the app uses as trigger keep its own defaults and slot', () => {
		render(
			<UIProvider components={{ Button: { className: APP_DEFAULT } }}>
				<Menu trigger={<Button>Open</Button>}>
					<MenuItem onClick={noop}>One</MenuItem>
				</Menu>
				<Popover trigger={<Button>Details</Button>} aria-label="Details">
					Body
				</Popover>
				<Tooltip content="Help">
					<Button>Help</Button>
				</Tooltip>
			</UIProvider>
		);

		for (const name of ['Open', 'Details', 'Help']) {
			const button = screen.getByRole('button', { name });

			expect(button).toHaveClass(APP_DEFAULT);
			expect(button).toHaveAttribute('data-ms-slot', 'button');
		}
		expect(screen.getByRole('button', { name: 'Open' })).toHaveAttribute(
			'aria-haspopup',
			'menu'
		);
	});

	test('should apply the Button defaults to a Button the app puts in a Modal', async () => {
		render(
			<UIProvider components={{ Button: { className: APP_DEFAULT } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void Modal.call({ title: 'Hello', children: <Button>Inside</Button> });
		});
		await screen.findByRole('dialog');

		expect(screen.getByRole('button', { name: 'Inside' })).toHaveClass(
			APP_DEFAULT
		);
		expect(screen.getByRole('button', { name: 'Close' })).not.toHaveClass(
			APP_DEFAULT
		);
	});
});
