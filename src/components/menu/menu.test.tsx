import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { installExitTransition } from '#components/shared/exit_test_style';

describe('Menu', () => {
	test('is closed by default', () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		expect(screen.queryByText('Move up')).not.toBeInTheDocument();
	});

	test('opens on trigger click', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));

		await waitFor(() =>
			expect(screen.getByText('Move up')).toBeInTheDocument()
		);
	});

	test('closes on a second trigger click', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByRole('menu')).toHaveAttribute('data-state', 'open')
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.queryByText('Move up')).not.toBeInTheDocument()
		);
	});

	test('closes when the backdrop is clicked', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByText('Move up')).toBeInTheDocument()
		);

		const backdrop = document.querySelector('[aria-hidden="true"]');
		expect(backdrop).not.toBeNull();
		fireEvent.click(backdrop as Element);

		await waitFor(() =>
			expect(screen.queryByText('Move up')).not.toBeInTheDocument()
		);
	});

	test('calls a menu item onClick without closing the trigger click handler twice', async () => {
		const handleItemClick = vi.fn<() => void>();
		const handleTriggerClick = vi.fn<() => void>();
		render(
			<Menu trigger={<button onClick={handleTriggerClick}>Options</button>}>
				<MenuItem onClick={handleItemClick}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByText('Move up')).toBeInTheDocument()
		);
		expect(handleTriggerClick).toHaveBeenCalledTimes(1);

		fireEvent.click(screen.getByText('Move up'));
		expect(handleItemClick).toHaveBeenCalledTimes(1);
	});

	test('should make the fading menu inert, collapse the trigger and run an item once', async () => {
		const removeExitTransition = installExitTransition();
		const handleItem = vi.fn<() => void>();
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={handleItem}>Move up</MenuItem>
			</Menu>
		);
		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByRole('menu')).toHaveAttribute('data-state', 'open')
		);

		fireEvent.click(screen.getByText('Move up'));
		fireEvent.click(screen.getByText('Move up'));

		expect(screen.getByRole('menu', { hidden: true })).toHaveAttribute('inert');
		expect(screen.getByText('Options')).toHaveAttribute(
			'aria-expanded',
			'false'
		);
		expect(screen.getByText('Options')).not.toHaveAttribute('aria-controls');
		expect(handleItem).toHaveBeenCalledTimes(1);
		removeExitTransition();
	});

	test('closes when a menu item is clicked', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByText('Move up')).toBeInTheDocument()
		);

		fireEvent.click(screen.getByText('Move up'));

		await waitFor(() =>
			expect(screen.queryByText('Move up')).not.toBeInTheDocument()
		);
	});

	test('focuses the first menu item when opened', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				<MenuItem onClick={vi.fn<() => void>()}>Move down</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));

		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());
	});

	test('ArrowDown moves focus to the next menu item', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				<MenuItem onClick={vi.fn<() => void>()}>Move down</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());

		fireEvent.keyDown(screen.getByText('Move up'), { key: 'ArrowDown' });

		expect(screen.getByText('Move down')).toHaveFocus();
	});

	test('closes and returns focus to the trigger on Escape', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());

		fireEvent.keyDown(screen.getByText('Move up'), { key: 'Escape' });

		await waitFor(() =>
			expect(screen.queryByText('Move up')).not.toBeInTheDocument()
		);
		expect(screen.getByText('Options')).toHaveFocus();
	});

	test('returns focus to the trigger without scrolling the page', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		fireEvent.click(screen.getByText('Options'));
		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());
		const focusSpy = vi.spyOn(screen.getByText('Options'), 'focus');

		fireEvent.keyDown(screen.getByText('Move up'), { key: 'Escape' });

		await waitFor(() =>
			expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true })
		);
	});

	test('reopens on a trigger click during the exit fade instead of re-closing', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));
		await waitFor(() =>
			expect(screen.getByRole('menu')).toHaveAttribute('data-state', 'open')
		);

		// Start closing (mid-exit-fade, isMounted still true) then click again.
		fireEvent.click(screen.getByText('Options'));
		fireEvent.click(screen.getByText('Options'));

		await waitFor(() =>
			expect(screen.getByRole('menu')).toHaveAttribute('data-state', 'open')
		);
	});

	test('exposes aria-haspopup and aria-expanded on the trigger', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		const trigger = screen.getByText('Options');

		expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
		expect(trigger).toHaveAttribute('aria-expanded', 'false');

		fireEvent.click(trigger);

		await waitFor(() =>
			expect(trigger).toHaveAttribute('aria-expanded', 'true')
		);
	});

	test('forwards a custom className to the wrapper', () => {
		render(
			<Menu trigger={<button>Options</button>} className="custom">
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		expect(screen.getByText('Options').parentElement).toHaveClass('custom');
	});

	test('should wrap the trigger in an inline-flex box so it adds no height under the baseline', () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		const wrapper = screen.getByText('Options').parentElement;
		expect(wrapper).toHaveClass('ms-inline-flex');
		expect(wrapper).not.toHaveClass('ms-inline-block');
	});

	test('forwards a ref to the wrapper alongside its own', () => {
		const ref = { current: null as HTMLSpanElement | null };
		render(
			<Menu trigger={<button>Options</button>} ref={ref}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		expect(ref.current).toBe(screen.getByText('Options').parentElement);
	});

	test('still focuses the first menu item when a consumer ref is passed', async () => {
		const ref = { current: null as HTMLSpanElement | null };
		render(
			<Menu trigger={<button>Options</button>} ref={ref}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));

		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());
	});

	test('names the menu by the trigger via aria-labelledby', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.click(screen.getByText('Options'));

		await waitFor(() =>
			expect(screen.getByRole('menu', { name: 'Options' })).toBeInTheDocument()
		);
	});

	test('generates a trigger id when the trigger has none', () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		expect(screen.getByText('Options')).toHaveAttribute('id');
	});

	test('preserves the trigger own id when it already has one', () => {
		render(
			<Menu trigger={<button id="custom-trigger-id">Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		expect(screen.getByText('Options')).toHaveAttribute(
			'id',
			'custom-trigger-id'
		);
	});

	test('sets aria-controls on the trigger while the menu is mounted', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);
		const trigger = screen.getByText('Options');
		expect(trigger).not.toHaveAttribute('aria-controls');

		fireEvent.click(trigger);

		await waitFor(() => expect(trigger).toHaveAttribute('aria-controls'));
		expect(trigger.getAttribute('aria-controls')).toBe(
			screen.getByRole('menu').id
		);
	});

	test('ArrowDown on the closed trigger opens the menu and focuses the first item', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				<MenuItem onClick={vi.fn<() => void>()}>Move down</MenuItem>
			</Menu>
		);

		fireEvent.keyDown(screen.getByText('Options'), { key: 'ArrowDown' });

		await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());
	});

	test('ArrowUp on the closed trigger opens the menu and focuses the last item', async () => {
		render(
			<Menu trigger={<button>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				<MenuItem onClick={vi.fn<() => void>()}>Move down</MenuItem>
			</Menu>
		);

		fireEvent.keyDown(screen.getByText('Options'), { key: 'ArrowUp' });

		await waitFor(() => expect(screen.getByText('Move down')).toHaveFocus());
	});

	test('still calls the trigger own onKeyDown when ArrowDown opens the menu', () => {
		const handleTriggerKeyDown = vi.fn<() => void>();
		render(
			<Menu trigger={<button onKeyDown={handleTriggerKeyDown}>Options</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</Menu>
		);

		fireEvent.keyDown(screen.getByText('Options'), { key: 'ArrowDown' });

		expect(handleTriggerKeyDown).toHaveBeenCalledTimes(1);
	});

	describe('disabled', () => {
		test('should stay closed on trigger click and ArrowDown', () => {
			render(
				<Menu trigger={<button>Options</button>} disabled>
					<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				</Menu>
			);
			fireEvent.click(screen.getByText('Options'));
			fireEvent.keyDown(screen.getByText('Options'), { key: 'ArrowDown' });
			fireEvent.keyDown(screen.getByText('Options'), { key: 'ArrowUp' });
			expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		});

		test('should close an open menu when it becomes disabled', async () => {
			const items = <MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>;
			const { rerender } = render(
				<Menu trigger={<button>Options</button>}>{items}</Menu>
			);
			fireEvent.click(screen.getByText('Options'));
			await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());
			rerender(
				<Menu trigger={<button>Options</button>} disabled>
					{items}
				</Menu>
			);
			await waitFor(() =>
				expect(screen.queryByRole('menu')).not.toBeInTheDocument()
			);
		});
	});

	describe('portal target', () => {
		test('renders the menu inside the dialog containing the trigger', async () => {
			render(
				<div role="dialog" aria-label="Settings">
					<Menu trigger={<button>Options</button>}>
						<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
					</Menu>
				</div>
			);

			fireEvent.click(screen.getByText('Options'));

			const menu = await screen.findByRole('menu');
			expect(screen.getByRole('dialog').contains(menu)).toBe(true);
		});

		test('renders the menu as a child of body when there is no dialog', async () => {
			render(
				<Menu trigger={<button>Options</button>}>
					<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				</Menu>
			);

			fireEvent.click(screen.getByText('Options'));

			const menu = await screen.findByRole('menu');
			expect(menu.parentElement?.parentElement).toBe(document.body);
		});
	});

	describe('unstyled', () => {
		const openUnstyledMenu = async () => {
			render(
				<Menu
					trigger={<button>Options</button>}
					unstyled
					panelClassName="custom-panel"
				>
					<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
					<MenuItem onClick={vi.fn<() => void>()}>Move down</MenuItem>
				</Menu>
			);
			fireEvent.click(screen.getByText('Options'));
			await waitFor(() => expect(screen.getByText('Move up')).toHaveFocus());
			return screen.getByRole('menu');
		};

		test('should drop the visual classes of the panel', async () => {
			const menu = await openUnstyledMenu();

			for (const token of [
				'border',
				'py-1',
				'shadow-lg',
				'backdrop-blur-sm',
				'min-w-40',
				'max-w-xs',
				'rounded-md',
				'duration-150',
			]) {
				expect(menu).not.toHaveClass(token);
			}
		});

		test('should keep the layout and behaviour of the panel', async () => {
			const menu = await openUnstyledMenu();

			expect(menu).toHaveClass('ms-w-max');
			await waitFor(() => expect(menu).toHaveAttribute('data-state', 'open'));
			expect(menu).toHaveAttribute('tabindex', '-1');
			expect(menu.parentElement).toHaveClass('ms-z-50');
		});

		test('should apply panelClassName to the menu element', async () => {
			const menu = await openUnstyledMenu();
			expect(menu).toHaveClass('custom-panel');
		});

		test('should apply panelClassName without unstyled', async () => {
			render(
				<Menu trigger={<button>Options</button>} panelClassName="custom-panel">
					<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
				</Menu>
			);
			fireEvent.click(screen.getByText('Options'));
			await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());

			expect(screen.getByRole('menu')).toHaveClass('custom-panel', 'ms-border');
		});

		test('should navigate with the arrow keys and close on Escape', async () => {
			await openUnstyledMenu();

			fireEvent.keyDown(screen.getByText('Move up'), { key: 'ArrowDown' });
			expect(screen.getByText('Move down')).toHaveFocus();

			fireEvent.keyDown(screen.getByText('Move down'), { key: 'Escape' });
			await waitFor(() =>
				expect(screen.queryByRole('menu')).not.toBeInTheDocument()
			);
			expect(screen.getByText('Options')).toHaveFocus();
		});
	});
});

describe('Menu height cap', () => {
	test('should publish the available viewport height on the floating element when opened', async () => {
		render(
			<Menu trigger={<button>Open</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>One</MenuItem>
			</Menu>
		);
		fireEvent.click(screen.getByRole('button', { name: 'Open' }));
		const floating = (await screen.findByRole('menu')).parentElement;
		await waitFor(() =>
			expect(
				floating?.style.getPropertyValue('--ms-floating-max-height')
			).toMatch(/^\d+(\.\d+)?px$/)
		);
	});

	test('should scroll the focused item into view when navigating by keyboard', async () => {
		const scrollIntoView = vi.fn<() => void>();
		Element.prototype.scrollIntoView = scrollIntoView;
		render(
			<Menu trigger={<button>Open</button>}>
				<MenuItem onClick={vi.fn<() => void>()}>One</MenuItem>
				<MenuItem onClick={vi.fn<() => void>()}>Two</MenuItem>
			</Menu>
		);
		fireEvent.click(screen.getByRole('button', { name: 'Open' }));
		const menu = await screen.findByRole('menu');
		await waitFor(() => expect(screen.getByText('One')).toHaveFocus());
		scrollIntoView.mockClear();
		fireEvent.keyDown(menu, { key: 'ArrowDown' });
		expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
	});
});
