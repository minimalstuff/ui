import '@testing-library/jest-dom/vitest';

import { render, screen, within } from '@testing-library/react';
import { createRef, type ComponentPropsWithRef } from 'react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';

function renderTabBar() {
	return render(
		<TabBar aria-label="Main">
			<TabBarLink href="/" icon="i-mdi-home" aria-current="page">
				Home
			</TabBarLink>
			<TabBarLink href="/search" icon="i-mdi-magnify">
				Search
			</TabBarLink>
			<TabBarLink href="/inbox" icon="i-mdi-inbox">
				Inbox
			</TabBarLink>
		</TabBar>
	);
}

describe('TabBar', () => {
	test('should expose a navigation landmark named by aria-label', () => {
		renderTabBar();
		expect(
			screen.getByRole('navigation', { name: 'Main' })
		).toBeInTheDocument();
	});

	test('should render one list item per link', () => {
		renderTabBar();
		const list = within(screen.getByRole('navigation')).getByRole('list');
		expect(within(list).getAllByRole('listitem')).toHaveLength(3);
	});

	test('should expose aria-current on the current link only', () => {
		renderTabBar();
		expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		expect(screen.getByRole('link', { name: 'Search' })).not.toHaveAttribute(
			'aria-current'
		);
	});

	test('should lay the links out as equal columns', () => {
		renderTabBar();
		expect(screen.getByRole('list')).toHaveClass(
			'ms-grid',
			'ms-grid-flow-col',
			'ms-auto-cols-fr'
		);
	});

	test('should merge className on the bar', () => {
		render(
			<TabBar aria-label="Main" className="fixed bottom-0">
				<TabBarLink href="/" icon="i-mdi-home">
					Home
				</TabBarLink>
			</TabBar>
		);
		expect(screen.getByRole('navigation')).toHaveClass(
			'fixed',
			'bottom-0',
			'ms-border-t'
		);
	});

	test('should drop the bar styling when unstyled', () => {
		render(
			<TabBar aria-label="Main" unstyled>
				<TabBarLink href="/" icon="i-mdi-home">
					Home
				</TabBarLink>
			</TabBar>
		);
		expect(screen.getByRole('navigation')).not.toHaveClass('ms-border-t');
		expect(screen.getByRole('list')).toHaveClass('ms-grid');
	});

	test('should have no accessibility violations', async () => {
		const { container } = renderTabBar();
		expect(await axe(container)).toHaveNoViolations();
	});
});

describe('TabBarLink', () => {
	test('should merge className with its own classes', () => {
		render(
			<TabBar aria-label="Main">
				<TabBarLink href="/" icon="i-mdi-home" className="custom-link">
					Home
				</TabBarLink>
			</TabBar>
		);
		expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(
			'custom-link',
			'ms-min-h-14'
		);
	});

	test('should forward the ref to the anchor', () => {
		const ref = createRef<HTMLAnchorElement>();
		render(
			<TabBar aria-label="Main">
				<TabBarLink ref={ref} href="/" icon="i-mdi-home">
					Home
				</TabBarLink>
			</TabBar>
		);
		expect(ref.current).toBe(screen.getByRole('link', { name: 'Home' }));
	});

	test('should hide the icon from assistive technology', () => {
		const { container } = renderTabBar();
		expect(container.querySelector('.i-mdi-home')).toHaveAttribute(
			'aria-hidden',
			'true'
		);
	});

	test('should take the pill radius from the radius prop', () => {
		const { container } = render(
			<TabBar aria-label="Main">
				<TabBarLink href="/" icon="i-mdi-home" radius="md">
					Home
				</TabBarLink>
			</TabBar>
		);
		expect(container.querySelector('.ms-rounded-md')).toBeInTheDocument();
	});

	test('should keep layout and drop colours when unstyled', () => {
		render(
			<TabBar aria-label="Main">
				<TabBarLink href="/" icon="i-mdi-home" unstyled>
					Home
				</TabBarLink>
			</TabBar>
		);
		const link = screen.getByRole('link', { name: 'Home' });
		expect(link).toHaveClass('ms-flex', 'ms-flex-col');
		expect(link).not.toHaveClass('ms-min-h-14', 'ms-text-xs');
	});

	test('should work through a wrapper that spreads its props', () => {
		function RouterLink(props: ComponentPropsWithRef<typeof TabBarLink>) {
			return <TabBarLink {...props} aria-current="page" />;
		}
		render(
			<TabBar aria-label="Main">
				<RouterLink href="/" icon="i-mdi-home">
					Home
				</RouterLink>
			</TabBar>
		);
		expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
			'aria-current',
			'page'
		);
	});
});
