import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';

function noop() {}

function renderSidebar(
	entries: React.ReactNode,
	props: Partial<SidebarProps> = {}
) {
	return render(
		<SidebarProvider isOpen={props.collapsed === undefined} onOpenChange={noop}>
			<Sidebar label="Main" {...props}>
				{entries}
			</Sidebar>
		</SidebarProvider>
	);
}

function queryGraphic(
	container: HTMLElement,
	slot: string
): HTMLElement | null {
	return container.querySelector<HTMLElement>(`[data-ms-slot="${slot}"]`);
}

describe('SidebarLink without an icon', () => {
	test('should take no room for a graphic in the expanded column', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels">Tunnels</SidebarLink>
		);

		expect(queryGraphic(container, 'sidebar-link-icon')).toHaveClass(
			'ms-hidden'
		);
		expect(screen.getByRole('link', { name: 'Tunnels' })).toBeInTheDocument();
	});

	test('should show the initial of its label in the icons column', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels">Tunnels</SidebarLink>,
			{ collapsed: 'icons' }
		);

		expect(queryGraphic(container, 'sidebar-link-icon')).toHaveTextContent('T');
	});

	test('should show the initial of its label in the rail column', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels">Tunnels</SidebarLink>,
			{ collapsed: 'rail' }
		);

		expect(queryGraphic(container, 'sidebar-link-icon')).toHaveTextContent('T');
	});

	test('should hide the initial from screen readers and keep the label as its name', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels">Tunnels</SidebarLink>,
			{ collapsed: 'icons' }
		);

		expect(queryGraphic(container, 'sidebar-link-icon')).toHaveAttribute(
			'aria-hidden',
			'true'
		);
		expect(
			screen.getByRole('link', { name: 'Tunnels', hidden: true })
		).toBeInTheDocument();
	});

	test('should draw the icon, not an initial, when it has one', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels" icon="i-mdi-pipe">
				Tunnels
			</SidebarLink>,
			{ collapsed: 'icons' }
		);

		const graphic = queryGraphic(container, 'sidebar-link-icon');
		expect(graphic).toHaveClass('i-mdi-pipe');
		expect(graphic).toBeEmptyDOMElement();
	});

	test('should draw an svg icon in a hidden box', () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels" icon={<svg data-testid="svg" />}>
				Tunnels
			</SidebarLink>
		);

		const graphic = queryGraphic(container, 'sidebar-link-icon');
		expect(graphic).toHaveAttribute('aria-hidden', 'true');
		expect(graphic).toContainElement(screen.getByTestId('svg'));
	});
});

describe('SidebarButton without an icon', () => {
	test('should show the initial of its label in the icons column', () => {
		const { container } = renderSidebar(
			<SidebarButton>Filters</SidebarButton>,
			{ collapsed: 'icons' }
		);

		expect(queryGraphic(container, 'sidebar-button-icon')).toHaveTextContent(
			'F'
		);
	});
});

describe('SidebarMenu without an icon or an avatar', () => {
	test('should show the initial of its label in the icons column', () => {
		const { container } = renderSidebar(
			<SidebarMenu label="Account">{null}</SidebarMenu>,
			{ collapsed: 'icons' }
		);

		expect(
			queryGraphic(container, 'sidebar-menu-button-icon')
		).toHaveTextContent('A');
	});
});

describe('Sidebar entries', () => {
	test('should have no accessibility violations without an icon', async () => {
		const { container } = renderSidebar(
			<SidebarLink href="/tunnels">Tunnels</SidebarLink>,
			{ collapsed: 'icons' }
		);

		expect(await axe(container)).toHaveNoViolations();
	});
});
