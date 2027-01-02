import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type MouseEvent, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { userEvent as realUserEvent } from 'vitest/browser';

import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { withViewport } from '#testing/browser_environment.ts';
import { getPortalScope } from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1440, height: 600 };
const BELOW_VIEWPORT = { width: 1099, height: 600 };
const THRESHOLD_VIEWPORT = { width: 1100, height: 600 };
const DRAWER_VIEWPORT = { width: 600, height: 600 };
const COLLAPSE_BELOW_PX = 1100;
const EXPANDED_WIDTH_PX = 256;
const FINE_RAIL_WIDTH_PX = 76;
const SHORT_NAME = 'Inbox';
const CUT_NAME =
	'Architecture and interior design references for the next renovation';

type PageProps = Pick<SidebarProps, 'collapsedTooltips'> & {
	initiallyOpen?: boolean;
	onOpenChange?: (isOpen: boolean) => void;
	entryCount?: number;
	overlayBelow?: 'md' | 'never';
};

function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

function ignoreOpenChange(): void {}

function Page({
	initiallyOpen = false,
	onOpenChange = ignoreOpenChange,
	entryCount = 0,
	overlayBelow = 'md',
	...sidebarProps
}: Readonly<PageProps>) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const handleOpenChange = (nextIsOpen: boolean) => {
		onOpenChange(nextIsOpen);
		setIsOpen(nextIsOpen);
	};
	const names = [
		SHORT_NAME,
		CUT_NAME,
		...Array.from({ length: entryCount }, (_, index) => `Entry ${index}`),
	];

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={handleOpenChange}
			collapseBelow={COLLAPSE_BELOW_PX}
			overlayBelow={overlayBelow}
		>
			<div className="flex h-dvh items-start">
				<Sidebar
					{...sidebarProps}
					label="Main"
					collapsed="rail"
					railSize="sm"
					header="Head"
					className="h-full"
				>
					{names.map((name) => (
						<SidebarLink
							key={name}
							href={`#${name}`}
							icon="ms-icon-check"
							onClick={stayOnPage}
						>
							{name}
						</SidebarLink>
					))}
				</Sidebar>
				<SidebarToggle />
			</div>
		</SidebarProvider>
	);
}

function getColumn(): HTMLElement {
	return screen.getByRole('navigation', { name: 'Main' });
}

function getToggle(): HTMLElement {
	return screen.getByRole('button', { name: /navigation$/ });
}

function getEntry(name: string): HTMLElement {
	return within(getColumn()).getByRole('link', { name });
}

function queryTooltip(): HTMLElement | null {
	return getPortalScope(document.body).queryByRole('tooltip');
}

/** The media query change reaches React a frame after the resize. */
function waitForResize(): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, 200));
}

async function expectWidth(width: number): Promise<void> {
	await waitFor(() =>
		expect(getColumn().getBoundingClientRect().width).toBe(width)
	);
}

describe('Sidebar thin rail', () => {
	it('should be 76px wide when collapsed to a sm rail', () =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			render(<Page />);

			await expectWidth(FINE_RAIL_WIDTH_PX);
			expect(getEntry(SHORT_NAME)).toBeVisible();
		}));

	it('should show no tooltip when the name is not cut', () =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			render(<Page />);

			await realUserEvent.hover(getEntry(SHORT_NAME));

			expect(queryTooltip()).toBeNull();
		}));

	it('should show a wrapped tooltip when a cut name is hovered, and close it on Escape', () =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			render(<Page />);
			const entry = getEntry(CUT_NAME);

			await realUserEvent.hover(entry);

			const tooltip = await getPortalScope(document.body).findByRole('tooltip');
			expect(tooltip).toHaveTextContent(CUT_NAME);
			expect(tooltip.getBoundingClientRect().width).toBeLessThanOrEqual(240);
			expect(entry).toHaveAccessibleName(CUT_NAME);
			expect(entry).not.toHaveAccessibleDescription();

			await userEvent.keyboard('{Escape}');

			await waitFor(() => expect(queryTooltip()).toBeNull());
		}));

	// No viewport change: the tooltip is still open when the style check looks at the page.
	it('should show the tooltip when a cut name takes keyboard focus', async () => {
		render(<Page overlayBelow="never" />);
		getEntry(SHORT_NAME).focus();

		await realUserEvent.keyboard('{Tab}');

		expect(
			await getPortalScope(document.body).findByRole('tooltip')
		).toHaveTextContent(CUT_NAME);
	});

	it('should show no tooltip when collapsedTooltips is false', () =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			render(<Page collapsedTooltips={false} />);

			await realUserEvent.hover(getEntry(CUT_NAME));

			expect(queryTooltip()).toBeNull();
		}));

	it('should scroll the entries alone when they do not fit', () =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			render(<Page entryCount={30} />);
			const content = getEntry(SHORT_NAME).closest<HTMLElement>(
				'[data-ms-slot="sidebar-content"]'
			);
			if (!content) throw new Error('expected the sidebar content');

			expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
			getEntry('Entry 29').focus();
			expect(content.scrollTop).toBeGreaterThan(0);
			expect(getComputedStyle(content).backgroundImage).toContain('gradient');
		}));
});

describe('Sidebar collapsing by itself', () => {
	it('should collapse below the width and follow the preference at it', () =>
		withViewport(BELOW_VIEWPORT, async () => {
			const onOpenChange = vi.fn<(isOpen: boolean) => void>();
			render(<Page initiallyOpen onOpenChange={onOpenChange} />);
			await expectWidth(FINE_RAIL_WIDTH_PX);

			await withViewport(THRESHOLD_VIEWPORT, () =>
				expectWidth(EXPANDED_WIDTH_PX)
			);

			expect(onOpenChange).not.toHaveBeenCalled();
		}));

	it('should keep a toggle made below the width until the window crosses it', () =>
		withViewport(BELOW_VIEWPORT, async () => {
			const onOpenChange = vi.fn<(isOpen: boolean) => void>();
			render(<Page onOpenChange={onOpenChange} />);

			await userEvent.click(getToggle());
			await expectWidth(EXPANDED_WIDTH_PX);
			await withViewport({ width: 900, height: 600 }, () =>
				expectWidth(EXPANDED_WIDTH_PX)
			);
			await withViewport(THRESHOLD_VIEWPORT, () =>
				expectWidth(FINE_RAIL_WIDTH_PX)
			);
			await waitForResize();
			await userEvent.click(getToggle());

			await expectWidth(EXPANDED_WIDTH_PX);
			expect(onOpenChange).not.toHaveBeenCalled();
		}));

	it('should stay collapsed above the width when the preference says so', () =>
		withViewport(BELOW_VIEWPORT, async () => {
			render(<Page />);

			await withViewport(DESKTOP_VIEWPORT, async () => {
				await expectWidth(FINE_RAIL_WIDTH_PX);
				expect(getToggle()).toHaveAccessibleName('Expand navigation');
			});
		}));

	it('should leave the drawer as it is below overlayBelow', () =>
		withViewport(DRAWER_VIEWPORT, async () => {
			render(<Page initiallyOpen />);
			await waitFor(() =>
				expect(getToggle()).toHaveAttribute('aria-haspopup', 'dialog')
			);

			await userEvent.click(getToggle());

			expect(
				await getPortalScope(document.body).findByRole('dialog', {
					name: 'Main',
				})
			).toBeInTheDocument();
		}));
});
