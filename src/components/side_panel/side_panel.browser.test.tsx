import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { NarrowWidthExample } from '#components/side_panel/examples/narrow_width.example';
import { ReturnFocusExample } from '#components/side_panel/examples/return_focus.example';
import { SidePanelDemo } from '#components/side_panel/side_panel_trigger';
import { OverviewSidePanel } from '#site/overview/overview_cards.tsx';
import { ConsumerUtilities } from '#storybook/consumer_utilities';
import { withMotionEnabled, withTokens } from '#storybook/play_tokens.ts';
import { publishDeclaredConditions } from '#storybook/style_check/publish_declared_conditions.ts';
import { withFullMotion, withViewport } from '#testing/browser_environment.ts';
import { expectFocusOn } from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const LAPTOP_VIEWPORT = { width: 1024, height: 768 };
const NARROW_WIDTH_PX = 300;
const PANEL_WIDTH_PX = 420;
const SLOW_EXIT_DURATION = '2s';

function getPanel(): HTMLElement {
	return screen.getByRole('complementary', { name: 'Details' });
}

function getPage(): HTMLElement {
	const page = document.querySelector<HTMLElement>(
		'[data-side-panel-demo-frame] > div'
	);
	if (!page) throw new Error('expected the demo page');
	return page;
}

function getWidthTransition(panel: HTMLElement): Animation | undefined {
	return panel
		.getAnimations()
		.find(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'width'
		);
}

function getHeaderWidth(panel: HTMLElement): number {
	const header = panel.querySelector('[data-ms-slot="side-panel-header"]');
	if (!header) throw new Error('expected a panel header');
	return header.getBoundingClientRect().width;
}

async function expectColumnMoving(
	panel: HTMLElement,
	settledHeaderWidth: number
): Promise<void> {
	await waitFor(() => expect(getWidthTransition(panel)).toBeDefined());
	expect(getComputedStyle(panel).transitionProperty).toContain('width');
	expect(getHeaderWidth(panel)).toBe(settledHeaderWidth);
}

async function expectColumnSettled(panel: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(getComputedStyle(panel).transitionDuration).toBe('0s')
	);
	expect(panel.getBoundingClientRect().width).toBe(PANEL_WIDTH_PX);
}

async function closeAndReopenColumn(): Promise<void> {
	const panel = getPanel();
	await expectColumnSettled(panel);
	const settledHeaderWidth = getHeaderWidth(panel);

	await userEvent.click(screen.getByRole('button', { name: 'Collapse panel' }));
	expect(panel).toHaveAttribute('inert');
	await expectColumnMoving(panel, settledHeaderWidth);
	await waitFor(() => expect(panel).not.toBeInTheDocument());

	await userEvent.click(screen.getByRole('button', { name: 'Show details' }));
	const reopened = await screen.findByRole('complementary', {
		name: 'Details',
	});
	await expectColumnMoving(reopened, settledHeaderWidth);
	await expectColumnSettled(reopened);
	expect(getHeaderWidth(reopened)).toBe(settledHeaderWidth);
}

const STYLE_CHECK_VIEWPORT_WIDTH = 1300;

beforeEach(() => {
	publishDeclaredConditions({
		conditions: [{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH }],
	});
});

describe('SidePanel', () => {
	it('should take its width from the size hook and show the custom collapse icon', () => {
		render(
			<ConsumerUtilities>
				<NarrowWidthExample />
			</ConsumerUtilities>
		);

		const panel = getPanel();

		expect(panel.getBoundingClientRect().width).toBe(NARROW_WIDTH_PX);
		expect(
			within(panel)
				.getByRole('button', { name: 'Collapse panel' })
				.querySelector('.i-mdi-page-layout-sidebar-left')
		).not.toBeNull();
	});

	it('should open fixed over the card on the overview', async () => {
		render(<OverviewSidePanel />);

		await userEvent.click(screen.getByRole('button', { name: 'Show details' }));
		const panel = await screen.findByRole('complementary', {
			name: 'Details',
		});

		expect(getComputedStyle(panel).position).toBe('fixed');
	});

	it('should sit in the layout flow beside the page at a desktop width', async () => {
		render(<SidePanelDemo />);

		await withViewport(DESKTOP_VIEWPORT, async () => {
			const panel = getPanel();

			expect(getComputedStyle(panel).position).toBe('sticky');
			expect(getPage().getBoundingClientRect().right).toBeLessThanOrEqual(
				panel.getBoundingClientRect().left
			);
		});
	});

	it('should animate the column of a right panel when it closes and opens at a desktop width', async () => {
		render(<SidePanelDemo />);

		await withViewport(DESKTOP_VIEWPORT, () =>
			withFullMotion(closeAndReopenColumn)
		);
	});

	it('should animate the column of a left panel when it closes and opens at a desktop width', async () => {
		render(<SidePanelDemo side="left" radius="lg" />);

		await withViewport(DESKTOP_VIEWPORT, () =>
			withFullMotion(closeAndReopenColumn)
		);
	});

	it('should animate the column when it never overlays at a laptop width', async () => {
		render(<SidePanelDemo overlayBelow="never" />);

		await withViewport(LAPTOP_VIEWPORT, () =>
			withFullMotion(closeAndReopenColumn)
		);
	});

	it('should slide an overlay out without changing its width when it closes', async () => {
		render(<SidePanelDemo />);

		await withViewport(LAPTOP_VIEWPORT, () =>
			withFullMotion(async () => {
				const panel = getPanel();
				await waitFor(() =>
					expect(getComputedStyle(panel).transitionDuration).toBe('0s')
				);
				await withTokens(
					{ '--ms-duration-normal': SLOW_EXIT_DURATION },
					async () => {
						await userEvent.click(
							screen.getByRole('button', { name: 'Collapse panel' })
						);

						expect(getWidthTransition(panel)).toBeUndefined();
						expect(getComputedStyle(panel).transitionProperty).toContain(
							'translate'
						);
						expect(panel.offsetWidth).toBe(PANEL_WIDTH_PX);
						await waitFor(() => expect(panel).not.toBeInTheDocument());
					}
				);
			})
		);
	});

	it('should change width at once when the visitor prefers reduced motion', async () => {
		render(<SidePanelDemo />);

		await withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				const panel = getPanel();
				await userEvent.click(
					screen.getByRole('button', { name: 'Collapse panel' })
				);

				expect(getWidthTransition(panel)).toBeUndefined();
				await waitFor(() => expect(panel).not.toBeInTheDocument());

				await userEvent.click(
					screen.getByRole('button', { name: 'Show details' })
				);
				const reopened = await screen.findByRole('complementary', {
					name: 'Details',
				});

				expect(reopened.getBoundingClientRect().width).toBe(PANEL_WIDTH_PX);
				expect(reopened.getAnimations()).toHaveLength(0);
			})
		);
	});

	it('should cover the page below the overlay breakpoint without shrinking it', async () => {
		render(<SidePanelDemo />);

		await withViewport(LAPTOP_VIEWPORT, async () => {
			const frame = getPage().parentElement;
			if (!frame) throw new Error('expected a frame around the page');

			expect(getComputedStyle(getPanel()).position).toBe('fixed');
			expect(getPage().getBoundingClientRect().width).toBe(
				frame.getBoundingClientRect().width - 2 * frame.clientLeft
			);
		});
	});

	it.each([
		{
			overlayBelow: 'lg',
			description: 'lg stays in the flow at a laptop width',
		},
		{
			overlayBelow: 'never',
			description: 'never stays in the flow at a laptop width',
		},
	] as const)(
		'should stay in the layout flow at a laptop width when overlayBelow is $overlayBelow',
		async ({ overlayBelow }) => {
			render(<SidePanelDemo overlayBelow={overlayBelow} />);

			await withViewport(LAPTOP_VIEWPORT, async () => {
				expect(getComputedStyle(getPanel()).position).toBe('sticky');
			});
		}
	);
});

describe('SidePanel focus', () => {
	it('should show a focus ring on the heading when the keyboard opens it', async () => {
		render(<ReturnFocusExample />);

		await userEvent.tab();
		await userEvent.keyboard('{Enter}');
		const heading = await screen.findByRole('heading', { name: 'Details' });

		await waitFor(() => expectFocusOn(heading));
		expect(heading.matches(':focus-visible')).toBe(true);
		expect(getComputedStyle(heading).outlineStyle).not.toBe('none');
	});

	it.each([
		{ viewport: DESKTOP_VIEWPORT, placement: 'inline' },
		{ viewport: LAPTOP_VIEWPORT, placement: 'overlay' },
	] as const)(
		'should return focus to the opener when Escape closes an $placement panel',
		async ({ viewport }) => {
			render(
				<ConsumerUtilities>
					<ReturnFocusExample startsOpen />
				</ConsumerUtilities>
			);

			await withViewport(viewport, async () => {
				await waitFor(() =>
					expect(screen.getByRole('heading', { name: 'Details' })).toHaveFocus()
				);

				await userEvent.keyboard('{Escape}');

				const opener = await screen.findByRole('button', {
					name: 'Show details',
				});
				await waitFor(() => expectFocusOn(opener));
			});
		}
	);

	it.each([
		{ viewport: DESKTOP_VIEWPORT, placement: 'inline' },
		{ viewport: LAPTOP_VIEWPORT, placement: 'overlay' },
	] as const)(
		'should return focus to the opener when the collapse button closes an $placement panel',
		async ({ viewport }) => {
			render(
				<ConsumerUtilities>
					<ReturnFocusExample startsOpen />
				</ConsumerUtilities>
			);

			await withViewport(viewport, async () => {
				await waitFor(() =>
					expect(screen.getByRole('heading', { name: 'Details' })).toHaveFocus()
				);

				await userEvent.click(
					screen.getByRole('button', { name: 'Collapse panel' })
				);

				const opener = await screen.findByRole('button', {
					name: 'Show details',
				});
				await waitFor(() => expectFocusOn(opener));
			});
		}
	);
});
