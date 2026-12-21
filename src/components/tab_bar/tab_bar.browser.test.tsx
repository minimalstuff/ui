import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';

import { ExpandedButtonExample } from '#components/tab_bar/examples/expanded_button.example';
import { LongFrenchLabelsExample } from '#components/tab_bar/examples/long_french_labels.example';
import { LongWordsExample } from '#components/tab_bar/examples/long_words.example';
import { ShortLabelsExample } from '#components/tab_bar/examples/short_labels.example';
import { expectFocusOn } from '#testing/play_helpers.ts';

const NARROW_VIEWPORT_WIDTH = 320;
const NARROW_VIEWPORT_HEIGHT = 640;
const MINIMUM_LINK_HEIGHT_PX = 56;
const SEMIBOLD_FONT_WEIGHT = '600';
const SUBPIXEL_TOLERANCE_PX = 1;

const DEFAULT_VIEWPORT = {
	width: window.innerWidth,
	height: window.innerHeight,
};

afterEach(async () => {
	await page.viewport(DEFAULT_VIEWPORT.width, DEFAULT_VIEWPORT.height);
});

describe('TabBar', () => {
	it('should keep the current link coloured while another link is hovered', async () => {
		render(<ShortLabelsExample />);
		const current = screen.getByRole('link', { name: 'Home' });
		const idle = screen.getByRole('link', { name: 'Search' });
		const idleColor = getComputedStyle(idle).color;

		await userEvent.hover(current);
		const currentColor = getComputedStyle(current).color;
		expect(currentColor).not.toBe(idleColor);

		await userEvent.hover(idle);
		expect(getComputedStyle(idle).color).not.toBe(idleColor);
		expect(getComputedStyle(current).color).toBe(currentColor);
	});

	it('should show a focus outline on the focused link when Tab is pressed', async () => {
		render(<ShortLabelsExample />);

		await userEvent.tab();
		await expectFocusOn(screen.getByRole('link', { name: 'Home' }));
		await userEvent.tab();

		const second = screen.getByRole('link', { name: 'Search' });
		await expectFocusOn(second);
		expect(getComputedStyle(second).outlineStyle).not.toBe('none');
	});

	it('should draw the current link bold and at least as tall as the minimum touch target', () => {
		render(<ShortLabelsExample />);

		const current = screen.getByRole('link', { name: 'Home' });

		expect(current).toHaveAttribute('aria-current', 'page');
		expect(getComputedStyle(current).fontWeight).toBe(SEMIBOLD_FONT_WEIGHT);
		expect(current.getBoundingClientRect().height).toBeGreaterThanOrEqual(
			MINIMUM_LINK_HEIGHT_PX
		);
	});

	it('should not overflow the page when French labels are shown on a narrow screen', async () => {
		await page.viewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		render(<LongFrenchLabelsExample />);

		const root = document.documentElement;

		expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
	});

	it('should keep every label inside its column when six long words share a narrow screen', async () => {
		await page.viewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		render(<LongWordsExample />);

		const overflowingSpans = screen.getAllByRole('link').flatMap((link) => {
			const linkBox = link.getBoundingClientRect();
			return [...link.querySelectorAll('span')].filter((span) => {
				const spanBox = span.getBoundingClientRect();
				return (
					spanBox.left < linkBox.left - SUBPIXEL_TOLERANCE_PX ||
					spanBox.right > linkBox.right + SUBPIXEL_TOLERANCE_PX
				);
			});
		});

		expect(overflowingSpans).toHaveLength(0);
	});

	it('should draw an expanded button like the current link and keep its height', () => {
		render(<ExpandedButtonExample />);

		const open = screen.getByRole('button', { name: 'More, 3 to review' });
		const closed = screen.getByRole('button', { name: 'Search' });

		expect(getComputedStyle(open).fontWeight).toBe(SEMIBOLD_FONT_WEIGHT);
		expect(getComputedStyle(open).color).not.toBe(
			getComputedStyle(closed).color
		);
		expect(open.getBoundingClientRect().height).toBe(
			closed.getBoundingClientRect().height
		);
	});

	it('should keep long labels on one line with an ellipsis on a narrow screen', async () => {
		await page.viewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		render(<LongFrenchLabelsExample />);

		const label = screen.getByText('Notifications');
		const heights = screen
			.getAllByRole('link')
			.map((link) => link.getBoundingClientRect().height);

		expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
		expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
		expect(new Set(heights).size).toBe(1);
	});
});
