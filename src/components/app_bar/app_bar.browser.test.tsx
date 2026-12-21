import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MediumExample } from '#components/app_bar/examples/medium.example';
import { StackedBelowMdExample } from '#components/app_bar/examples/stacked_below_md.example';
import { WithHomeLinkExample } from '#components/app_bar/examples/with_home_link.example';
import { withViewport } from '#testing/browser_environment.ts';

const NARROW_VIEWPORT = { width: 600, height: 800 };
const WIDE_VIEWPORT = { width: 1000, height: 800 };
const MEDIUM_BAR_MIN_HEIGHT_PX = 48;
const MEDIUM_BAR_MAX_HEIGHT_PX = 56;
const SUBPIXEL_TOLERANCE_PX = 1;

describe('AppBar', () => {
	it('should expose a banner that shows the home link', () => {
		render(<WithHomeLinkExample />);

		expect(screen.getByRole('banner')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Home' })).toBeVisible();
	});

	it('should hold a 32px control without overflowing when it is medium', () => {
		render(<MediumExample />);

		const bar = screen.getByRole('banner');
		const { height } = bar.getBoundingClientRect();

		expect(height).toBeGreaterThanOrEqual(MEDIUM_BAR_MIN_HEIGHT_PX);
		expect(height).toBeLessThanOrEqual(MEDIUM_BAR_MAX_HEIGHT_PX);
		expect(bar.scrollHeight).toBeLessThanOrEqual(
			Math.ceil(height) + SUBPIXEL_TOLERANCE_PX
		);
	});

	it('should put the title under start and end when the screen is below the stacking breakpoint', async () => {
		await withViewport(NARROW_VIEWPORT, async () => {
			render(<StackedBelowMdExample />);

			const start = screen.getByRole('link', { name: 'Home' });
			const title = screen.getByText('Dashboard');

			expect(title.getBoundingClientRect().top).toBeGreaterThanOrEqual(
				start.getBoundingClientRect().bottom
			);
			expect(title.getBoundingClientRect().width).toBeGreaterThan(
				NARROW_VIEWPORT.width / 2
			);
		});
	});

	it('should keep the title between start and end when the screen is wide enough', async () => {
		await withViewport(WIDE_VIEWPORT, async () => {
			render(<StackedBelowMdExample />);

			const start = screen.getByRole('link', { name: 'Home' });
			const title = screen.getByText('Dashboard');

			expect(title.getBoundingClientRect().top).toBeLessThan(
				start.getBoundingClientRect().bottom
			);
		});
	});
});
