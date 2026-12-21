import { render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import {
	DEFAULT_DEMO_ARGS,
	FOLDED_DEMO_ARGS,
} from '#components/sidebar/examples/demo_args.example';
import { SidebarDemoPage } from '#components/sidebar/examples/demo_page.example';
import { SidebarDemoPreview } from '#components/sidebar/examples/demo_preview.example';
import { EntriesWithoutIconExample } from '#components/sidebar/examples/entries_without_icon.example';
import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import type { SidebarSide } from '#components/sidebar/sidebar_side';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { withFullMotion, withViewport } from '#testing/browser_environment.ts';
import {
	expectFocusOn,
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
} from '#testing/play_helpers.ts';
import { withMotionEnabled } from '#testing/play_tokens.ts';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const NARROW_VIEWPORT = { width: 600, height: 800 };
const SMALL_SCREEN_VIEWPORT = { width: 700, height: 800 };
const OVERLAY_VIEWPORT = { width: 400, height: 800 };
const DEFAULT_WIDTH_PX = 256;
const KEYBOARD_STEP_PX = 16;
const MIN_WIDTH_PX = 200;
const MAX_WIDTH_PX = 500;
const COLLAPSING_COLUMN_SELECTOR = '[data-ms-slot=sidebar][data-state=closed]';

const ignoreOpenChange = (): void => undefined;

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

function findWidthTransition(element: HTMLElement): Animation | undefined {
	return element
		.getAnimations()
		.find(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'width'
		);
}

async function expectWidth(element: HTMLElement, width: number): Promise<void> {
	await waitFor(() =>
		expect(element.getBoundingClientRect().width).toBe(width)
	);
}

function measureMarkOffset(): number {
	const column = getColumn();
	const mark = column.querySelector(
		'[data-ms-slot="sidebar-header"] [aria-hidden="true"]'
	);
	if (!mark) throw new Error('expected a mark in the header');
	const columnCentre =
		column.getBoundingClientRect().left + column.clientWidth / 2;
	const { left, width } = mark.getBoundingClientRect();
	return left + width / 2 - columnCentre;
}

async function waitForOverlayLayout(toggle: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(toggle).toHaveAttribute('aria-haspopup', 'dialog')
	);
}

async function openOverlay(): Promise<HTMLElement> {
	const toggle = getToggle();
	await waitForOverlayLayout(toggle);
	await userEvent.click(toggle);
	const dialog = await getPortalScope(document.body).findByRole('dialog', {
		name: 'Main',
	});
	await waitForDialogOpen(dialog);
	return dialog;
}

async function expectOverlayClosed(): Promise<void> {
	await waitForRemoval(() =>
		getPortalScope(document.body).queryByRole('dialog')
	);
	const toggle = getToggle();
	expect(toggle).toHaveAttribute('aria-expanded', 'false');
	await waitFor(() => expectFocusOn(toggle));
}

function OverlaySidebar({ side }: Readonly<{ side: SidebarSide }>) {
	return (
		<SidebarProvider isOpen onOpenChange={ignoreOpenChange} overlayBelow="xl">
			<SidebarToggle />
			<Sidebar label="Main" side={side} header="Workspace" footer="Signed in">
				<a href="https://example.com/item">Item</a>
			</Sidebar>
		</SidebarProvider>
	);
}

function CollapsingSidebar() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow="never"
		>
			<HoldExitStyle selector={COLLAPSING_COLUMN_SELECTOR} />
			<SidebarToggle />
			<Sidebar label="Collapsing">
				<a href="https://example.com/item">Item</a>
			</Sidebar>
		</SidebarProvider>
	);
}

describe('Sidebar', () => {
	it('should centre the mark of the header when the column is folded to icons', async () => {
		render(<SidebarDemoPreview {...FOLDED_DEMO_ARGS} label="Main" />);

		await waitFor(() => expect(measureMarkOffset()).toBeCloseTo(0, 0));
	});

	it('should centre the mark of the header when the column is folded to a rail', async () => {
		render(
			<SidebarDemoPreview {...FOLDED_DEMO_ARGS} label="Main" collapsed="rail" />
		);

		await waitFor(() => expect(measureMarkOffset()).toBeCloseTo(0, 0));
	});

	it('should fold the column without a fold button when the toggle is pressed', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} showFoldButton={false} />);
			const toggle = getToggle();
			expect(
				within(getColumn()).queryByRole('button', { name: 'Collapse sidebar' })
			).not.toBeInTheDocument();

			await userEvent.click(toggle);

			expect(toggle).toHaveAttribute('aria-expanded', 'false');
		});
	});

	it('should animate the width and hand focus to the toggle when the column folds at desktop width', async () => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			withFullMotion(async () => {
				render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} />);
				const column = getColumn();
				const toggle = getToggle();
				expect(toggle).toHaveAttribute('aria-expanded', 'true');
				expect(toggle).toHaveAttribute('aria-controls', column.id);
				await expectWidth(column, DEFAULT_WIDTH_PX);

				await userEvent.click(
					within(column).getByRole('button', { name: 'Collapse sidebar' })
				);

				await waitFor(() => expect(findWidthTransition(column)).toBeDefined());
				expect(toggle).toHaveAttribute('aria-expanded', 'false');
				expect(column).toHaveAttribute('inert');
				await expectFocusOn(toggle);
				await expectWidth(column, 0);
				await waitFor(() =>
					expect(getComputedStyle(column).visibility).toBe('hidden')
				);

				await userEvent.click(toggle);

				expect(toggle).toHaveAttribute('aria-expanded', 'true');
				await expectWidth(column, DEFAULT_WIDTH_PX);
			})
		);
	});

	it('should fold the column without a width transition when the user prefers reduced motion', async () => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} />);
				const column = getColumn();

				await userEvent.click(getToggle());

				expect(findWidthTransition(column)).toBeUndefined();
				expect(column.getBoundingClientRect().width).toBe(0);
			})
		);
	});

	it('should open over the page and close on a link, Escape or the backdrop when the screen is narrow', async () => {
		await withViewport(NARROW_VIEWPORT, async () => {
			render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} />);
			const toggle = getToggle();
			await waitForOverlayLayout(toggle);
			expect(toggle).toHaveAttribute('aria-expanded', 'false');

			const dialog = await openOverlay();
			expect(dialog).toHaveAttribute('aria-modal', 'true');
			expect(toggle).toHaveAttribute('aria-expanded', 'true');
			await userEvent.click(within(dialog).getByRole('link', { name: 'Team' }));
			await expectOverlayClosed();

			await openOverlay();
			await userEvent.keyboard('{Escape}');
			await expectOverlayClosed();

			await openOverlay();
			const backdrop = document.querySelector(
				'[data-ms-slot="sidebar-overlay-backdrop"]'
			);
			if (!backdrop) throw new Error('expected a backdrop');
			await userEvent.click(backdrop);
			await expectOverlayClosed();
		});
	});

	it('should close the overlay and show the column when the screen widens', async () => {
		await withViewport(NARROW_VIEWPORT, async () => {
			render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} />);
			await openOverlay();

			await withViewport(DESKTOP_VIEWPORT, async () => {
				await waitForRemoval(() =>
					getPortalScope(document.body).queryByRole('dialog')
				);
				await expectWidth(getColumn(), DEFAULT_WIDTH_PX);
				expect(getToggle()).toHaveFocus();
			});
		});
	});

	it('should move focus to the toggle when the screen narrows around a focused link', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(<SidebarDemoPage {...DEFAULT_DEMO_ARGS} />);
			screen.getByRole('link', { name: 'Team' }).focus();

			await withViewport(NARROW_VIEWPORT, async () => {
				await waitFor(() => expect(getToggle()).toHaveFocus());
			});
		});
	});

	it('should move focus to the toggle when the screen narrows under the resize handle', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(
				<SidebarDemoPage {...DEFAULT_DEMO_ARGS} isResizable collapsed="icons" />
			);
			within(getColumn()).getByRole('separator').focus();

			await withViewport(SMALL_SCREEN_VIEWPORT, async () => {
				await waitFor(() => expect(getToggle()).toHaveFocus());
			});
		});
	});

	it('should resize with the keyboard and reset on a double click when the handle is used', async () => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			render(
				<SidebarDemoPage {...DEFAULT_DEMO_ARGS} isResizable collapsed="icons" />
			);
			const column = getColumn();
			const handle = within(column).getByRole('separator');
			expect(handle).toHaveAttribute('aria-valuemin', String(MIN_WIDTH_PX));
			expect(handle).toHaveAttribute('aria-valuemax', String(MAX_WIDTH_PX));

			handle.focus();
			await userEvent.keyboard('{ArrowRight}');
			await expectWidth(column, DEFAULT_WIDTH_PX + KEYBOARD_STEP_PX);
			await userEvent.keyboard('{End}');
			await expectWidth(column, MAX_WIDTH_PX);
			await userEvent.keyboard('{Home}');
			await expectWidth(column, MIN_WIDTH_PX);

			const grip = handle.querySelector('[data-ms-slot="sidebar-resize-grip"]');
			if (!grip) throw new Error('expected a resize grip');
			await userEvent.dblClick(grip);
			await expectWidth(column, DEFAULT_WIDTH_PX);
		});
	});

	it('should keep the column on screen while it narrows when the exit is held', async () => {
		render(<CollapsingSidebar />);

		await userEvent.click(screen.getByRole('button'));

		expect(document.querySelector(COLLAPSING_COLUMN_SELECTOR)).toHaveClass(
			'ms-sidebar-transition'
		);
	});

	it.each<SidebarSide>(['left', 'right'])(
		'should open the overlay from the %s side when the screen is narrow',
		async (side) => {
			await withViewport(OVERLAY_VIEWPORT, async () => {
				render(<OverlaySidebar side={side} />);

				const dialog = await openOverlay();

				expect(dialog).toBeVisible();
			});
		}
	);

	it('should give an entry without an icon no room for a graphic in the open column', () => {
		render(<EntriesWithoutIconExample />);

		const opened = within(
			screen.getByRole('navigation', { name: 'Without icons, hidden' })
		);
		const graphics = opened
			.getByRole('link', { name: 'Tunnels' })
			.querySelectorAll('[data-ms-slot="sidebar-link-icon"]');
		const widths = [...graphics].map(
			(graphic) => graphic.getBoundingClientRect().width
		);

		expect(opened.getByRole('link', { name: 'Tunnels' })).toBeVisible();
		expect(widths.every((width) => width === 0)).toBe(true);
	});
});
