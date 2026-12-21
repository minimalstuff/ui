import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { AppBar } from '#components/app_bar/app_bar';

function renderAppBar(props: Parameters<typeof AppBar>[0] = {}) {
	return render(
		<AppBar
			start={<a href="/">Home</a>}
			title="Dashboard"
			end={<button type="button">Settings</button>}
			{...props}
		/>
	);
}

describe('AppBar', () => {
	test('should expose the banner landmark', () => {
		renderAppBar();
		expect(screen.getByRole('banner')).toBeInTheDocument();
	});

	test('should render the start, title and end slots', () => {
		renderAppBar();
		expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
		expect(screen.getByText('Dashboard')).toBeInTheDocument();
		expect(
			screen.getByRole('button', { name: 'Settings' })
		).toBeInTheDocument();
	});

	test('should apply the three-column grid and minimum height by default', () => {
		renderAppBar();
		expect(screen.getByRole('banner')).toHaveClass(
			'ms-grid',
			'ms-grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
			'ms-min-h-8'
		);
	});

	test('should let the slots shrink and truncate the title instead of overflowing', () => {
		renderAppBar();
		const titleSlot = screen.getByText('Dashboard');
		expect(titleSlot).toHaveClass('ms-min-w-0', 'ms-truncate');
		expect(
			screen.getByRole('link', { name: 'Home' }).parentElement
		).toHaveClass('ms-min-w-0');
		expect(
			screen.getByRole('button', { name: 'Settings' }).parentElement
		).toHaveClass('ms-min-w-0');
	});

	test('should drop the default classes when unstyled', () => {
		renderAppBar({ unstyled: true, className: 'custom' });
		const banner = screen.getByRole('banner');
		expect(banner).toHaveClass('custom');
		expect(banner).not.toHaveClass('ms-grid');
		expect(banner).not.toHaveClass('ms-border-b');
	});

	test('should apply the slot class hooks', () => {
		renderAppBar({ startClassName: 'start-hook', endClassName: 'end-hook' });
		expect(
			screen.getByRole('link', { name: 'Home' }).parentElement
		).toHaveClass('start-hook');
		expect(
			screen.getByRole('button', { name: 'Settings' }).parentElement
		).toHaveClass('end-hook');
	});

	test('should have no accessibility violations', async () => {
		const { container } = renderAppBar();
		expect(await axe(container)).toHaveNoViolations();
	});

	describe('size', () => {
		test('should keep the compact bar by default', () => {
			renderAppBar();
			expect(screen.getByRole('banner')).toHaveClass(
				'ms-min-h-8',
				'ms-text-xs'
			);
		});

		test('should make a taller bar with larger text for size md', () => {
			renderAppBar({ size: 'md' });
			const banner = screen.getByRole('banner');
			expect(banner).toHaveClass('ms-min-h-12', 'ms-text-sm');
			expect(banner).not.toHaveClass('ms-min-h-8');
		});
	});

	describe('stackBelow', () => {
		test('should keep the three columns at every width by default', () => {
			renderAppBar();
			expect(screen.getByRole('banner')).not.toHaveClass('ms-app-bar-stack-md');
		});

		test('should stack the title under start and end below the breakpoint', () => {
			renderAppBar({ stackBelow: 'md' });
			expect(screen.getByRole('banner')).toHaveClass('ms-app-bar-stack-md');
			expect(screen.getByText('Dashboard')).toHaveClass(
				'ms-app-bar-stack-title-md'
			);
		});

		test.each(['lg', 'xl'] as const)(
			'should follow the %s breakpoint',
			(stackBelow) => {
				renderAppBar({ stackBelow });
				expect(screen.getByRole('banner')).toHaveClass(
					`ms-app-bar-stack-${stackBelow}`
				);
			}
		);

		test('should not stack a title that has neither start nor end', () => {
			render(<AppBar title="Dashboard" stackBelow="md" />);
			expect(screen.getByRole('banner')).not.toHaveClass('ms-app-bar-stack-md');
		});

		test('should keep the reading order of start, title and end', () => {
			renderAppBar({ stackBelow: 'md' });
			const order = Array.from(
				screen.getByRole('banner').children,
				(child) => child.textContent
			);
			expect(order).toEqual(['Home', 'Dashboard', 'Settings']);
		});
	});
});
