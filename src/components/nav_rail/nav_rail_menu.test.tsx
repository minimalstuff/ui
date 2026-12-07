import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef, type ComponentPropsWithRef, type ReactNode } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';
import { UIProvider } from '#components/ui_provider/ui_provider';

type AccountMenuExtras = ComponentPropsWithRef<'button'> & {
	badge?: ReactNode;
	panelClassName?: string;
};

function renderAccountMenu(extras: Readonly<AccountMenuExtras> = {}) {
	return render(
		<NavRail
			aria-label="Main"
			footer={
				<NavRailMenu icon="i-mdi-account" label="Account" {...extras}>
					<MenuItem onClick={vi.fn<() => void>()}>Profile</MenuItem>
					<MenuItem onClick={vi.fn<() => void>()}>Sign out</MenuItem>
				</NavRailMenu>
			}
		>
			<li>Home</li>
		</NavRail>
	);
}

describe('NavRailMenu', () => {
	test('should render its list item as a direct child of the list', () => {
		renderAccountMenu();
		const item = screen.getByRole('button', { name: 'Account' }).closest('li');
		expect(item?.parentElement?.tagName).toBe('UL');
	});

	test('should keep the menu wrapper inside the list item', () => {
		renderAccountMenu();
		const wrapper = screen
			.getByRole('button', { name: 'Account' })
			.closest('[data-ms-slot="nav-rail-menu"]');
		expect(wrapper?.parentElement?.tagName).toBe('LI');
	});

	test('should announce a menu popup that is collapsed by default', () => {
		renderAccountMenu();
		const button = screen.getByRole('button', { name: 'Account' });
		expect(button).toHaveAttribute('aria-haspopup', 'menu');
		expect(button).toHaveAttribute('aria-expanded', 'false');
	});

	test('should open the menu and set aria-expanded on click', async () => {
		renderAccountMenu();
		const button = screen.getByRole('button', { name: 'Account' });

		fireEvent.click(button);

		await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());
		expect(button).toHaveAttribute('aria-expanded', 'true');
	});

	test('should open on ArrowDown and focus the first item', async () => {
		renderAccountMenu();

		fireEvent.keyDown(screen.getByRole('button', { name: 'Account' }), {
			key: 'ArrowDown',
		});

		await waitFor(() =>
			expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus()
		);
	});

	test('should return focus to the button when Escape closes the menu', async () => {
		renderAccountMenu();
		const button = screen.getByRole('button', { name: 'Account' });
		fireEvent.keyDown(button, { key: 'ArrowDown' });
		await waitFor(() =>
			expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus()
		);

		fireEvent.keyDown(screen.getByRole('menuitem', { name: 'Profile' }), {
			key: 'Escape',
		});

		await waitFor(() => expect(button).toHaveFocus());
		expect(button).toHaveAttribute('aria-expanded', 'false');
	});

	test('should name the button by its label when an avatar replaces the icon', () => {
		render(
			<NavRail
				aria-label="Main"
				footer={
					<NavRailMenu
						avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
						label="Account"
					>
						<MenuItem onClick={vi.fn<() => void>()}>Profile</MenuItem>
					</NavRailMenu>
				}
			>
				<li>Home</li>
			</NavRail>
		);

		expect(screen.getByRole('button', { name: 'Account' })).toBeInTheDocument();
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});

	test('should include the badge in the accessible name', () => {
		renderAccountMenu({
			badge: <Badge shape="count">3</Badge>,
		});
		expect(
			screen.getByRole('button', { name: /Account.*3/ })
		).toBeInTheDocument();
	});

	test('should forward ref and button props to the button', () => {
		const ref = createRef<HTMLButtonElement>();
		renderAccountMenu({ ref, 'aria-label': 'Account, 2 alerts' });
		expect(ref.current).toBe(
			screen.getByRole('button', { name: 'Account, 2 alerts' })
		);
	});

	test('should name the menu panel with the nav-rail-menu slot', async () => {
		renderAccountMenu();
		fireEvent.click(screen.getByRole('button', { name: 'Account' }));
		await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());
		expect(screen.getByRole('menu')).toHaveAttribute(
			'data-ms-slot',
			'nav-rail-menu-panel'
		);
	});

	test('should apply panelClassName to the menu panel', async () => {
		renderAccountMenu({ panelClassName: 'custom-panel' });
		fireEvent.click(screen.getByRole('button', { name: 'Account' }));
		await waitFor(() =>
			expect(screen.getByRole('menu')).toHaveClass('custom-panel')
		);
	});

	test('should read its defaults from UIProvider', () => {
		render(
			<UIProvider components={{ NavRailMenu: { className: 'from-provider' } }}>
				<NavRail
					aria-label="Main"
					footer={
						<NavRailMenu icon="i-mdi-account" label="Account">
							<MenuItem onClick={vi.fn<() => void>()}>Profile</MenuItem>
						</NavRailMenu>
					}
				>
					<li>Home</li>
				</NavRail>
			</UIProvider>
		);
		expect(screen.getByRole('button', { name: 'Account' })).toHaveClass(
			'from-provider'
		);
	});

	test('should have no accessibility violations', async () => {
		const { container } = renderAccountMenu();
		expect(await axe(container)).toHaveNoViolations();
	});
});
