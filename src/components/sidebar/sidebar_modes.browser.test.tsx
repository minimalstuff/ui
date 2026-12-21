import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type MouseEvent, useState } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent as realUserEvent } from 'vitest/browser';

import { AppBar } from '#components/app_bar/app_bar';
import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { MenuItem } from '#components/menu_item/menu_item';
import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { withFullMotion, withViewport } from '#testing/browser_environment.ts';
import {
	expectFocusOn,
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
} from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const NARROW_VIEWPORT = { width: 600, height: 800 };
const EXPANDED_WIDTH_PX = 256;
const ICONS_WIDTH_PX = 52;
const RAIL_WIDTH_PX = 88;
const MAX_WIDTH_PX = 500;
const POLL_OPTIONS = { timeout: 3000 };
const ICON_GAP_PX = 8;
const COLLAPSED_BORDER_WIDTH = '2px';
const LABEL_CLIP_WIDTH_PX = 1;
/** Longer than the tooltip's 100 ms pointer-leave grace. */
const PAST_POINTER_LEAVE_GRACE_MS = 300;

type EntriesPageProps = Pick<
	SidebarProps,
	'collapsed' | 'collapsedTooltips' | 'side'
> & {
	initiallyOpen?: boolean;
};

function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

function ignoreClick(): void {}

function wait(durationMs: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, durationMs));
}

function Entries() {
	return (
		<>
			<SidebarButton icon="ms-icon-search">Search</SidebarButton>
			<SidebarLink
				href="#inbox"
				icon="ms-icon-info"
				aria-current="page"
				onClick={stayOnPage}
				end={
					<Badge shape="count" size="xs" variant="solid">
						12
					</Badge>
				}
			>
				Inbox
			</SidebarLink>
			<SidebarSection title="Projects">
				<SidebarLink
					href="#tunnels"
					icon="ms-icon-check"
					onClick={stayOnPage}
					actions={
						<IconButton
							size="xs"
							icon="ms-icon-info"
							aria-label="Tunnels options"
						/>
					}
				>
					Tunnels
				</SidebarLink>
			</SidebarSection>
		</>
	);
}

function AccountMenu() {
	return (
		<SidebarMenu
			label="Account"
			avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
		>
			<MenuItem onClick={ignoreClick}>Profile</MenuItem>
			<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
		</SidebarMenu>
	);
}

function EntriesPage({
	initiallyOpen = false,
	collapsed = 'icons',
	...sidebarProps
}: Readonly<EntriesPageProps>) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const [width, setWidth] = useState<number>();

	return (
		<SidebarProvider isOpen={isOpen} onOpenChange={setIsOpen}>
			<div className="flex min-h-dvh flex-col">
				<AppBar start={<SidebarToggle />} title="Tunneler" />
				<div
					className={`flex flex-1 ${sidebarProps.side === 'right' ? 'flex-row-reverse' : ''}`}
				>
					<Sidebar
						{...sidebarProps}
						collapsed={collapsed}
						label="Main"
						footer={<AccountMenu />}
						width={width}
						onWidthChange={setWidth}
					>
						<Entries />
					</Sidebar>
					<main className="min-w-0 flex-1 p-6">
						<h1 className="mb-4 text-lg font-medium">Tunnels</h1>
						<p className="text-sm">The page stays next to the navigation.</p>
					</main>
				</div>
			</div>
		</SidebarProvider>
	);
}

function getColumn(): HTMLElement {
	return screen.getByRole('navigation', { name: 'Main' });
}

function getToggle(): HTMLElement {
	const toggle = document.querySelector<HTMLElement>(
		'[data-ms-slot="sidebar-toggle"]'
	);
	if (!toggle) throw new Error('expected a sidebar toggle');
	return toggle;
}

function getPart(root: HTMLElement, slot: string): HTMLElement {
	const part = root.querySelector<HTMLElement>(`[data-ms-slot="${slot}"]`);
	if (!part) throw new Error(`expected a ${slot}`);
	return part;
}

function getInbox(column: HTMLElement): HTMLElement {
	return within(column).getByRole('link', { name: /^Inbox/ });
}

function hasWidthTransition(element: HTMLElement): boolean {
	return element
		.getAnimations()
		.some(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'width'
		);
}

function readWidth(element: HTMLElement): number {
	return element.getBoundingClientRect().width;
}

async function expectWidth(element: HTMLElement, width: number): Promise<void> {
	await waitFor(() =>
		expect(element.getBoundingClientRect().width).toBe(width)
	);
}

async function expectAnimatedWidth(width: number): Promise<void> {
	const column = getColumn();
	await userEvent.click(getToggle());
	await waitFor(() => expect(hasWidthTransition(column)).toBe(true));
	await expectWidth(column, width);
}

async function expectToggleName(name: string): Promise<void> {
	expect(getToggle()).toHaveAccessibleName(name);
}

async function expandAndCollapse(collapsedWidth: number): Promise<void> {
	const column = getColumn();
	await expectWidth(column, collapsedWidth);
	expect(within(column).queryByRole('separator')).toBeNull();
	await expectToggleName('Expand navigation');

	await expectAnimatedWidth(EXPANDED_WIDTH_PX);
	expect(within(column).getByRole('separator')).toBeVisible();
	await expectToggleName('Collapse navigation');

	await expectAnimatedWidth(collapsedWidth);
}

async function expectNoTooltip(): Promise<void> {
	await waitFor(() =>
		expect(getPortalScope(document.body).queryByRole('tooltip')).toBeNull()
	);
}

async function expectTooltip(label: string): Promise<HTMLElement> {
	const tooltip = await getPortalScope(document.body).findByRole('tooltip');
	expect(tooltip).toHaveTextContent(label);
	return tooltip;
}

async function openOverlay(): Promise<HTMLElement> {
	const toggle = getToggle();
	await waitFor(() =>
		expect(toggle).toHaveAttribute('aria-haspopup', 'dialog')
	);

	await userEvent.click(toggle);

	const dialog = await getPortalScope(document.body).findByRole('dialog', {
		name: 'Main',
	});
	await waitForDialogOpen(dialog);
	return dialog;
}

async function closeOverlayWithEscape(): Promise<void> {
	await userEvent.keyboard('{Escape}');
	await waitForRemoval(() =>
		getPortalScope(document.body).queryByRole('dialog')
	);
}

describe('Sidebar modes', () => {
	it('should animate the width between expanded and icons when the toggle is pressed', async () => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			withFullMotion(async () => {
				render(<EntriesPage />);

				await expandAndCollapse(ICONS_WIDTH_PX);

				expect(getColumn()).not.toHaveAttribute('inert');
			})
		);
	});

	it('should animate the width between expanded and a rail when the toggle is pressed', async () => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			withFullMotion(async () => {
				render(<EntriesPage collapsed="rail" />);

				await expandAndCollapse(RAIL_WIDTH_PX);

				expect(getColumn()).not.toHaveAttribute('inert');
			})
		);
	});

	it('should keep the resized width when the column narrows to its mode and comes back', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage initiallyOpen />);
			const column = getColumn();
			within(column).getByRole('separator').focus();
			await userEvent.keyboard('{End}');
			await expect
				.poll(() => readWidth(column), POLL_OPTIONS)
				.toBe(MAX_WIDTH_PX);

			await userEvent.click(getToggle());
			await expect
				.poll(() => readWidth(column), POLL_OPTIONS)
				.toBe(ICONS_WIDTH_PX);

			await userEvent.click(getToggle());
			await expect
				.poll(() => readWidth(column), POLL_OPTIONS)
				.toBe(MAX_WIDTH_PX);
			await realUserEvent.dblClick(getPart(column, 'sidebar-resize-grip'));
			await expect
				.poll(() => readWidth(column), POLL_OPTIONS)
				.toBe(EXPANDED_WIDTH_PX);
		});
	});

	it('should show the label of an icon in a tooltip on hover and on focus', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage />);
			const column = getColumn();
			const inbox = getInbox(column);
			const search = within(column).getByRole('button', { name: 'Search' });
			const pointer = userEvent.setup();

			await pointer.hover(inbox);
			const tooltip = await expectTooltip('Inbox');
			await waitFor(() =>
				expect(tooltip.getBoundingClientRect().left).toBeGreaterThanOrEqual(
					inbox.getBoundingClientRect().right
				)
			);
			expect(inbox).not.toHaveAttribute('aria-describedby');
			await pointer.hover(tooltip);
			await wait(PAST_POINTER_LEAVE_GRACE_MS);
			expect(tooltip).toBeVisible();
			await pointer.unhover(tooltip);
			await expectNoTooltip();

			getToggle().focus();
			await userEvent.tab();
			await expectFocusOn(search);
			await expectTooltip('Search');
			await userEvent.keyboard('{Escape}');
			await expectNoTooltip();
		});
	});

	it('should show the tooltip before the entry when the column is on the right', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage side="right" />);
			const inbox = getInbox(getColumn());

			await userEvent.hover(inbox);

			const tooltip = await expectTooltip('Inbox');
			await waitFor(() =>
				expect(tooltip.getBoundingClientRect().right).toBeLessThanOrEqual(
					inbox.getBoundingClientRect().left
				)
			);
		});
	});

	it('should narrow a right column to the width of a rail', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage collapsed="rail" side="right" />);

			await expect
				.poll(() => readWidth(getColumn()), POLL_OPTIONS)
				.toBe(RAIL_WIDTH_PX);
		});
	});

	it('should show no tooltip when the tooltips are turned off', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage collapsedTooltips={false} />);

			await userEvent.hover(getInbox(getColumn()));

			await expectNoTooltip();
			expect(getPortalScope(document.body).queryByRole('tooltip')).toBeNull();
		});
	});

	it('should draw the entries as icons alone when the column is folded to icons', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage />);
			const column = getColumn();
			const inbox = getInbox(column);

			const label = within(inbox).getByText('Inbox');
			expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(
				LABEL_CLIP_WIDTH_PX
			);
			const badge = getPart(inbox, 'sidebar-item-badge');
			const icon = getPart(inbox, 'sidebar-link-icon');
			expect(getComputedStyle(inbox).borderTopWidth).toBe(
				COLLAPSED_BORDER_WIDTH
			);
			expect(inbox.offsetHeight).toBe(
				within(column).getByRole('button', { name: 'Search' }).offsetHeight
			);
			expect(badge.getBoundingClientRect().left).toBeLessThan(
				icon.getBoundingClientRect().right + ICON_GAP_PX
			);
			expect(badge.getBoundingClientRect().top).toBeLessThan(
				icon.getBoundingClientRect().top
			);
			const title = within(column).getByText('Projects');
			expect(title.getBoundingClientRect().width).toBeLessThanOrEqual(
				LABEL_CLIP_WIDTH_PX
			);
			expect(getPart(column, 'sidebar-section-separator')).toBeVisible();
			expect(
				within(column).getByRole('group', { name: 'Projects' })
			).toBeVisible();
			expect(
				within(column).queryByRole('button', { name: 'Tunnels options' })
			).toBeNull();
		});
	});

	it('should draw each icon above its label when the column is folded to a rail', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage collapsed="rail" />);
			const inbox = getInbox(getColumn());

			const label = within(inbox).getByText('Inbox');
			expect(label).toBeVisible();
			expect(label.getBoundingClientRect().top).toBeGreaterThanOrEqual(
				getPart(inbox, 'sidebar-link-icon').getBoundingClientRect().bottom
			);
			await userEvent.hover(inbox);
			await expectNoTooltip();
		});
	});

	it('should keep focus on an entry when the column folds', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage initiallyOpen />);
			const column = getColumn();
			const inbox = getInbox(column);
			inbox.focus();

			getToggle().click();

			await expect
				.poll(() => readWidth(column), POLL_OPTIONS)
				.toBe(ICONS_WIDTH_PX);
			expect(getInbox(column)).toBe(inbox);
			await expectFocusOn(inbox);
		});
	});

	it('should move focus to the toggle when the focused actions are hidden by the fold', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage initiallyOpen />);
			within(getColumn())
				.getByRole('button', { name: 'Tunnels options' })
				.focus();

			getToggle().click();

			await waitFor(() => expect(getToggle()).toHaveFocus());
		});
	});

	it('should open the menu of an icon beside the column and give focus back on Escape', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<EntriesPage />);
			const trigger = within(getColumn()).getByRole('button', {
				name: 'Account',
			});

			await userEvent.click(trigger);

			const menu = await getPortalScope(document.body).findByRole('menu');
			expect(trigger).toHaveAttribute('aria-expanded', 'true');
			expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(
				trigger.getBoundingClientRect().right
			);
			await expectNoTooltip();
			await userEvent.keyboard('{Escape}');
			await waitFor(() => expect(trigger).toHaveFocus());
		});
	});

	it('should open the column expanded over the page whatever its mode when the screen is narrow', async () => {
		await withViewport(NARROW_VIEWPORT, async () => {
			render(<EntriesPage />);

			const dialog = await openOverlay();

			expect(within(dialog).getByText('Projects')).toBeVisible();
			expect(
				within(getInbox(dialog)).getByText('Inbox').getBoundingClientRect()
					.width
			).toBeGreaterThan(LABEL_CLIP_WIDTH_PX);
			expect(
				within(dialog).getByRole('button', { name: 'Tunnels options' })
			).toBeVisible();
			await userEvent.hover(getInbox(dialog));
			await expectNoTooltip();
			await closeOverlayWithEscape();
		});
	});

	it('should align the footer with the entries when the column is over the page', async () => {
		await withViewport(NARROW_VIEWPORT, async () => {
			render(<EntriesPage />);

			const dialog = await openOverlay();

			const entry = within(dialog).getByRole('button', { name: 'Search' });
			const footerEntry = within(dialog).getByRole('button', {
				name: 'Account',
			});
			expect(footerEntry.getBoundingClientRect().left).toBeCloseTo(
				entry.getBoundingClientRect().left
			);
			expect(footerEntry.getBoundingClientRect().width).toBeCloseTo(
				entry.getBoundingClientRect().width
			);
			await closeOverlayWithEscape();
		});
	});
});
