import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { MenuCloseContext } from '#components/menu/menu_context';
import { MenuItem } from '#components/menu_item/menu_item';
import { RADIUS_CLASSES, type Radius } from '#components/shared/radius';

const RADII: readonly Radius[] = ['none', 'sm', 'md', 'lg', 'xl', 'full'];

describe('MenuItem', () => {
	test('renders children', () => {
		render(<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>);
		expect(screen.getByText('Move up')).toBeInTheDocument();
	});

	test('calls onClick and stops propagation', () => {
		const handleClick = vi.fn<() => void>();
		const handleParentClick = vi.fn<() => void>();
		render(
			<div onClick={handleParentClick}>
				<MenuItem onClick={handleClick}>Move up</MenuItem>
			</div>
		);

		fireEvent.click(screen.getByRole('menuitem'));

		expect(handleClick).toHaveBeenCalledTimes(1);
		expect(handleParentClick).not.toHaveBeenCalled();
	});

	test('applies danger color', () => {
		render(
			<MenuItem onClick={vi.fn<() => void>()} danger>
				Delete
			</MenuItem>
		);
		expect(screen.getByText('Delete')).toHaveClass('ms-text-danger-ink');
	});

	test('mutes the icon of a regular row', () => {
		const { container } = render(
			<MenuItem onClick={vi.fn<() => void>()} icon="i-mdi-cog">
				Settings
			</MenuItem>
		);
		const icon = container.querySelector('.i-mdi-cog');
		expect(icon?.parentElement).toHaveClass('ms-text-ink-subtle');
		expect(icon).not.toHaveClass('ms-text-ink-subtle');
	});

	test('lets the icon of a danger row inherit the red text', () => {
		const { container } = render(
			<MenuItem onClick={vi.fn<() => void>()} icon="i-mdi-delete" danger>
				Delete
			</MenuItem>
		);
		expect(container.querySelector('.i-mdi-delete')).not.toHaveClass(
			'ms-text-ink-subtle'
		);
	});

	test('disables the button', () => {
		render(
			<MenuItem onClick={vi.fn<() => void>()} disabled>
				Move up
			</MenuItem>
		);
		expect(screen.getByRole('menuitem')).toBeDisabled();
	});

	test('calls the enclosing menu close callback when provided', () => {
		const closeMenu = vi.fn<() => void>();
		render(
			<MenuCloseContext.Provider value={closeMenu}>
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			</MenuCloseContext.Provider>
		);

		fireEvent.click(screen.getByRole('menuitem'));

		expect(closeMenu).toHaveBeenCalledTimes(1);
	});

	test('works standalone without a menu close callback', () => {
		render(<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>);
		expect(() => fireEvent.click(screen.getByRole('menuitem'))).not.toThrow();
	});

	test('forwards a custom className alongside its own classes', () => {
		render(
			<MenuItem onClick={vi.fn<() => void>()} className="custom">
				Move up
			</MenuItem>
		);
		const item = screen.getByRole('menuitem');
		expect(item).toHaveClass('custom');
		expect(item).toHaveClass('ms-flex');
	});

	test('forwards a ref to the underlying button', () => {
		const ref = { current: null as HTMLButtonElement | null };
		render(
			<MenuItem onClick={vi.fn<() => void>()} ref={ref}>
				Move up
			</MenuItem>
		);
		expect(ref.current).toBe(screen.getByRole('menuitem'));
	});

	describe('with trailing content', () => {
		test('renders it inside the row', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} trailing={<span>⌘K</span>}>
					Shortcuts
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveTextContent('⌘K');
		});

		test('dims it without dropping below readable contrast', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} trailing="Dark">
					Theme
				</MenuItem>
			);
			expect(screen.getByText('Dark')).toHaveClass('ms-text-ink-subtle');
		});

		test('announces itself as part of the row', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} trailing="Dark">
					Theme
				</MenuItem>
			);
			expect(
				screen.getByRole('menuitem', { name: 'Theme Dark' })
			).toBeInTheDocument();
		});

		test('renders nothing extra when omitted', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()}>Shortcuts</MenuItem>
			);
			expect(container.querySelector('.ms-ml-auto')).not.toBeInTheDocument();
		});

		test('leaves the row as the only control', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} trailing="Dark">
					Theme
				</MenuItem>
			);
			expect(screen.getAllByRole('menuitem')).toHaveLength(1);
			expect(
				screen.queryByRole('button', { name: 'Dark' })
			).not.toBeInTheDocument();
		});

		test('works on a link too', () => {
			render(
				<MenuItem href="/docs" trailing={<span>↗</span>}>
					Documentation
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveTextContent('↗');
		});

		test('coexists with the selected check mark', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()} selected trailing="⌘D">
					Dark
				</MenuItem>
			);

			expect(screen.getByText('⌘D')).toBeInTheDocument();
			expect(container.querySelector('.ms-i-mdi-check')).toBeInTheDocument();
		});

		test('groups with the check mark behind a single auto margin', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()} selected trailing="⌘D">
					Dark
				</MenuItem>
			);

			// Flexbox splits free space evenly across every auto margin on the
			// axis, so a second one would scatter the end content instead of
			// pinning it as one block.
			expect(container.querySelectorAll('.ms-ml-auto')).toHaveLength(1);
		});

		test('pins the check mark on its own when there is no trailing content', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()} selected>
					Dark
				</MenuItem>
			);
			expect(container.querySelectorAll('.ms-ml-auto')).toHaveLength(1);
		});
	});

	describe('as one option of a choice', () => {
		test('reports as a radio menu item when selected is given', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} selected={false}>
					Light
				</MenuItem>
			);
			expect(screen.getByRole('menuitemradio')).toBeInTheDocument();
		});

		test('stays a plain menu item when selected is omitted', () => {
			render(<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>);
			expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument();
			expect(screen.getByRole('menuitem')).toBeInTheDocument();
		});

		test('reports itself as checked when selected', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} selected>
					Light
				</MenuItem>
			);
			expect(screen.getByRole('menuitemradio')).toBeChecked();
		});

		test('reports itself as unchecked when not selected', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} selected={false}>
					Light
				</MenuItem>
			);
			expect(screen.getByRole('menuitemradio')).not.toBeChecked();
		});

		test('shows a check mark when selected', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()} selected>
					Light
				</MenuItem>
			);
			expect(container.querySelector('.ms-i-mdi-check')).not.toHaveClass(
				'ms-invisible'
			);
		});

		test('keeps the check mark space when not selected', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()} selected={false}>
					Light
				</MenuItem>
			);
			expect(container.querySelector('.ms-i-mdi-check')).toHaveClass(
				'ms-invisible'
			);
		});

		test('renders no check mark for a plain action', () => {
			const { container } = render(
				<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>
			);
			expect(
				container.querySelector('.ms-i-mdi-check')
			).not.toBeInTheDocument();
		});

		test('still calls onClick and closes the menu', () => {
			const handleClick = vi.fn<() => void>();
			const closeMenu = vi.fn<() => void>();
			render(
				<MenuCloseContext.Provider value={closeMenu}>
					<MenuItem onClick={handleClick} selected={false}>
						Light
					</MenuItem>
				</MenuCloseContext.Provider>
			);

			fireEvent.click(screen.getByRole('menuitemradio'));

			expect(handleClick).toHaveBeenCalledTimes(1);
			expect(closeMenu).toHaveBeenCalledTimes(1);
		});
	});

	describe('as a link', () => {
		test('renders an anchor with the given href', () => {
			render(<MenuItem href="/settings">Settings</MenuItem>);

			const item = screen.getByRole('menuitem');
			expect(item.tagName).toBe('A');
			expect(item).toHaveAttribute('href', '/settings');
		});

		test('adds a safe rel when opening in a new tab', () => {
			render(
				<MenuItem href="https://example.com" target="_blank">
					Docs
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveAttribute(
				'rel',
				'noopener noreferrer'
			);
		});

		test('keeps an explicit rel over the default one', () => {
			render(
				<MenuItem href="https://example.com" target="_blank" rel="external">
					Docs
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveAttribute('rel', 'external');
		});

		test('closes the enclosing menu when followed', () => {
			const closeMenu = vi.fn<() => void>();
			render(
				<MenuCloseContext.Provider value={closeMenu}>
					<MenuItem href="/settings">Settings</MenuItem>
				</MenuCloseContext.Provider>
			);

			fireEvent.click(screen.getByRole('menuitem'));

			expect(closeMenu).toHaveBeenCalledTimes(1);
		});

		test('stops click propagation', () => {
			const handleParentClick = vi.fn<() => void>();
			render(
				<div onClick={handleParentClick}>
					<MenuItem href="/settings">Settings</MenuItem>
				</div>
			);

			fireEvent.click(screen.getByRole('menuitem'));

			expect(handleParentClick).not.toHaveBeenCalled();
		});

		test('drops the href when disabled', () => {
			render(
				<MenuItem href="/settings" disabled>
					Settings
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).not.toHaveAttribute('href');
		});

		test('marks itself aria-disabled when disabled', () => {
			render(
				<MenuItem href="/settings" disabled>
					Settings
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveAttribute(
				'aria-disabled',
				'true'
			);
		});

		test('applies danger color', () => {
			render(
				<MenuItem href="/settings" danger>
					Settings
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveClass('ms-text-danger-ink');
		});

		test('renders the icon', () => {
			const { container } = render(
				<MenuItem href="/settings" icon="i-mdi-cog">
					Settings
				</MenuItem>
			);
			expect(container.querySelector('.i-mdi-cog')).toBeInTheDocument();
		});

		test('forwards a ref to the underlying anchor', () => {
			const ref = { current: null as HTMLAnchorElement | null };
			render(
				<MenuItem href="/settings" ref={ref}>
					Settings
				</MenuItem>
			);
			expect(ref.current).toBe(screen.getByRole('menuitem'));
		});
	});

	describe('unstyled', () => {
		test('should drop the visual classes of a button', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} unstyled>
					Move up
				</MenuItem>
			);

			const item = screen.getByRole('menuitem');
			for (const token of [
				'px-3',
				'py-2',
				'text-sm',
				'ms-text-ink',
				'gap-2',
				'transition-colors',
				'focus-visible:ms-bg-item-active',
				'outline-hidden',
				'focus-visible:outline-2',
				'focus-visible:ms-outline-focus',
				'hover:enabled:ms-bg-neutral-soft',
			]) {
				expect(item).not.toHaveClass(token);
			}
		});

		test('should keep the layout, disabled and focus classes of a button', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} unstyled disabled>
					Move up
				</MenuItem>
			);

			expect(screen.getByRole('menuitem')).toHaveClass(
				'ms-flex',
				'ms-w-full',
				'ms-items-center',
				'ms-cursor-pointer',
				'ms-whitespace-nowrap',
				'ms-text-left',
				'disabled:ms-cursor-not-allowed'
			);
			expect(screen.getByRole('menuitem')).toBeDisabled();
		});

		test('should drop the visual classes and keep the layout of a link', () => {
			render(
				<MenuItem href="/settings" unstyled danger>
					Settings
				</MenuItem>
			);

			const item = screen.getByRole('menuitem');
			expect(item).not.toHaveClass(
				'ms-px-3',
				'ms-text-danger-ink',
				'hover:ms-bg-danger-soft'
			);
			expect(item).toHaveClass('ms-flex', 'ms-w-full');
		});

		test('should drop the icon and trailing colours', () => {
			const { container } = render(
				<MenuItem
					onClick={vi.fn<() => void>()}
					unstyled
					icon="i-mdi-cog"
					trailing="Dark"
					selected
				>
					Theme
				</MenuItem>
			);

			expect(container.querySelector('.i-mdi-cog')).not.toHaveClass(
				'ms-text-ink-subtle'
			);
			expect(screen.getByText('Dark')).not.toHaveClass('ms-text-xs');
			expect(container.querySelector('.ms-i-mdi-check')).not.toHaveClass(
				'ms-text-selected'
			);
		});

		test('should ignore radius', () => {
			render(
				<MenuItem onClick={vi.fn<() => void>()} unstyled radius="lg">
					Move up
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).not.toHaveClass('ms-rounded-lg');
		});
	});

	describe('radius', () => {
		test.each(RADII)(
			'should map %s to its radius class on a button',
			(radius) => {
				render(
					<MenuItem onClick={vi.fn<() => void>()} radius={radius}>
						Move up
					</MenuItem>
				);
				expect(screen.getByRole('menuitem')).toHaveClass(
					RADIUS_CLASSES[radius]
				);
			}
		);

		test('should round a link', () => {
			render(
				<MenuItem href="/settings" radius="md">
					Settings
				</MenuItem>
			);
			expect(screen.getByRole('menuitem')).toHaveClass('ms-rounded-md');
		});

		test('should add no radius class by default', () => {
			render(<MenuItem onClick={vi.fn<() => void>()}>Move up</MenuItem>);
			expect(screen.getByRole('menuitem').className).not.toMatch(/rounded/);
		});
	});
});
