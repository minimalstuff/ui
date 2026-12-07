import '@testing-library/jest-dom/vitest';

import {
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from '@testing-library/react';
import { createRef, type ReactNode } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Avatar } from '#components/avatar/avatar';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';

function renderRail({
	header,
	footer,
}: Readonly<{ header?: ReactNode; footer?: ReactNode }> = {}) {
	return render(
		<NavRail aria-label="Main" header={header} footer={footer}>
			<NavRailLink href="/" icon="i-mdi-home" aria-current="page">
				Home
			</NavRailLink>
			<NavRailLink href="/inbox" icon="i-mdi-inbox">
				Inbox
			</NavRailLink>
		</NavRail>
	);
}

const SETTINGS_LINK = (
	<NavRailLink href="/settings" icon="i-mdi-cog">
		Settings
	</NavRailLink>
);

describe('NavRail', () => {
	test('should expose a navigation landmark named by aria-label', () => {
		renderRail();
		expect(
			screen.getByRole('navigation', { name: 'Main' })
		).toBeInTheDocument();
	});

	test('should render a single list when there is neither header nor footer', () => {
		const { container } = renderRail();
		expect(screen.getAllByRole('list')).toHaveLength(1);
		expect(
			container.querySelector('[data-ms-slot="nav-rail-header"]')
		).not.toBeInTheDocument();
	});

	test('should render the header, the main list and the footer list in that order', () => {
		renderRail({ header: <a href="/">Logo</a>, footer: SETTINGS_LINK });
		const rail = screen.getByRole('navigation');
		const [mainList, footerList] = within(rail).getAllByRole('list');
		expect(rail.firstElementChild).toHaveTextContent('Logo');
		expect(mainList).toHaveTextContent('Home Inbox');
		expect(footerList).toHaveTextContent('Settings');
		expect(footerList).toHaveClass('ms-mt-auto');
		expect(mainList).toHaveAttribute('role', 'list');
		expect(footerList).toHaveAttribute('role', 'list');
	});

	test('should keep layout and drop the surface when unstyled', () => {
		render(
			<NavRail aria-label="Main" unstyled footer={SETTINGS_LINK}>
				<NavRailLink href="/" icon="i-mdi-home">
					Home
				</NavRailLink>
			</NavRail>
		);
		const rail = screen.getByRole('navigation');
		expect(rail).toHaveClass('ms-flex-col', 'ms-overflow-y-auto');
		expect(rail).not.toHaveClass('ms-border-e', 'ms-nav-rail-bg');
		expect(screen.getAllByRole('list')[1]).toHaveClass('ms-mt-auto');
	});

	test('should merge className and forward the ref to the nav', () => {
		const ref = createRef<HTMLElement>();
		render(
			<NavRail ref={ref} aria-label="Main" className="sticky">
				<NavRailLink href="/" icon="i-mdi-home">
					Home
				</NavRailLink>
			</NavRail>
		);
		expect(ref.current).toBe(screen.getByRole('navigation'));
		expect(ref.current).toHaveClass('sticky', 'ms-border-e');
	});

	test('should open a menu from a footer item and give focus back to its trigger', async () => {
		renderRail({
			footer: (
				<li>
					<Menu
						trigger={<IconButton icon="i-mdi-account" aria-label="Account" />}
					>
						<MenuItem onClick={vi.fn<() => void>()}>Sign out</MenuItem>
					</Menu>
				</li>
			),
		});
		const trigger = screen.getByRole('button', { name: 'Account' });
		fireEvent.click(trigger);
		const menu = screen.getByRole('menu');
		fireEvent.keyDown(screen.getByRole('menuitem', { name: 'Sign out' }), {
			key: 'Escape',
		});
		await waitFor(() => expect(menu).not.toBeInTheDocument());
		expect(trigger).toHaveFocus();
	});

	test('should have no accessibility violations', async () => {
		const { container } = renderRail({
			header: <a href="/">Logo</a>,
			footer: SETTINGS_LINK,
		});
		expect(await axe(container)).toHaveNoViolations();
	});
});

describe('NavRailLink', () => {
	test('should expose aria-current on the current link only', () => {
		renderRail();
		expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		expect(screen.getByRole('link', { name: 'Inbox' })).not.toHaveAttribute(
			'aria-current'
		);
	});

	test('should read the rail hooks and name its own slots', () => {
		const { container } = renderRail();
		const link = screen.getByRole('link', { name: 'Home' });
		expect(link).toHaveClass('aria-[current=page]:ms-nav-rail-active-color');
		expect(link).toHaveAttribute('data-ms-slot', 'nav-rail-link');
		expect(
			container.querySelector('[data-ms-slot="nav-rail-link-pill"]')
		).toHaveClass('group-[[aria-current=page]]:ms-nav-rail-active-pill');
	});
});

describe('NavRailButton', () => {
	test('should forward its props and ref to a button that does not submit forms', () => {
		const ref = createRef<HTMLButtonElement>();
		const handleClick = vi.fn<() => void>();
		render(
			<NavRail aria-label="Main">
				<NavRailButton
					ref={ref}
					icon="i-mdi-magnify"
					aria-expanded
					onClick={handleClick}
				>
					Search
				</NavRailButton>
			</NavRail>
		);
		const button = screen.getByRole('button', { expanded: true });
		fireEvent.click(button);
		expect(handleClick).toHaveBeenCalledOnce();
		expect(button).toHaveAttribute('type', 'button');
		expect(ref.current).toBe(button);
	});

	test('should draw the avatar in the pill in place of the icon, and be named by the label', () => {
		const { container } = render(
			<NavRail aria-label="Main">
				<NavRailButton
					avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
				>
					Account
				</NavRailButton>
			</NavRail>
		);
		const pill = container.querySelector(
			'[data-ms-slot="nav-rail-button-pill"]'
		);
		expect(screen.getByRole('button')).toHaveAccessibleName('Account');
		expect(pill?.querySelector('[data-ms-slot="avatar"]')).toBeInTheDocument();
		expect(
			container.querySelector('[data-ms-slot="nav-rail-button-icon"]')
		).toBeNull();
	});

	test('should make the badge part of the accessible name, after the label', () => {
		const { container } = render(
			<NavRail aria-label="Main">
				<NavRailButton icon="i-mdi-dots-horizontal" badge="3">
					More
				</NavRailButton>
			</NavRail>
		);
		expect(screen.getByRole('button')).toHaveAccessibleName('More 3');
		expect(
			container.querySelector('[data-ms-slot="nav-rail-item-badge"]')
		).toHaveTextContent('3');
	});
});
