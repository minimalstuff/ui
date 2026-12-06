import '@testing-library/jest-dom/vitest';

import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { startThemeSync, useThemeStore } from '#stores/theme_store/theme_store';

const WEBKIT_GTK_USER_AGENT =
	'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
const CHROME_USER_AGENT =
	'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

function mockViewTransition() {
	const startViewTransition = vi.fn<
		(callback: () => void) => { ready: Promise<void> }
	>((callback) => {
		callback();
		return { ready: Promise.resolve() };
	});
	Object.defineProperty(document, 'startViewTransition', {
		value: startViewTransition,
		configurable: true,
		writable: true,
	});
	vi.stubGlobal(
		'matchMedia',
		vi.fn(() => ({ matches: false }))
	);
	HTMLElement.prototype.animate = vi.fn<() => Animation>();
	return startViewTransition;
}

let stopThemeSync: () => void;

describe('ThemeToggle', () => {
	beforeEach(() => {
		stopThemeSync = startThemeSync();
	});

	afterEach(() => {
		stopThemeSync();
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		Reflect.deleteProperty(document, 'startViewTransition');
		useThemeStore.setState({ theme: 'system' });
		localStorage.clear();
	});

	test('should name the action to the next theme via aria-label', () => {
		render(<ThemeToggle />);
		expect(screen.getByRole('button')).toHaveAttribute(
			'aria-label',
			'Switch to light theme'
		);
	});

	test('should show the aria-label in a tooltip on hover when tooltip is true', () => {
		render(<ThemeToggle tooltip />);
		const button = screen.getByRole('button');
		act(() => {
			fireEvent.pointerEnter(button.parentElement as HTMLElement);
		});

		expect(screen.getByRole('tooltip')).toHaveTextContent(
			'Switch to light theme'
		);
	});

	test('accepts a custom aria-label', () => {
		render(<ThemeToggle getAriaLabel={(nextTheme) => `Next: ${nextTheme}`} />);
		expect(screen.getByRole('button')).toHaveAttribute(
			'aria-label',
			'Next: light'
		);
	});

	test('clicking cycles to the next theme', async () => {
		render(<ThemeToggle />);

		fireEvent.click(screen.getByRole('button'));

		await waitFor(() => {
			expect(useThemeStore.getState().theme).toBe('light');
		});
	});

	test('forwards size to the underlying icon button', () => {
		render(<ThemeToggle size="lg" />);
		expect(screen.getByRole('button')).toHaveClass('ms-p-3');
	});

	test('forwards variant to the underlying icon button', () => {
		render(<ThemeToggle variant="ghost" />);
		expect(screen.getByRole('button')).not.toHaveClass(
			'ms-border-border-strong'
		);
	});

	test('should keep its accessible name and drop visual classes when unstyled', () => {
		render(<ThemeToggle unstyled />);
		const button = screen.getByRole('button', {
			name: 'Switch to light theme',
		});
		expect(button).not.toHaveClass('ms-border', 'ms-p-2', 'ms-rounded-md');
		expect(button.querySelector('.ms-text-primary-ink')).toBeNull();
	});

	test('should ignore radius and variant when unstyled', () => {
		render(<ThemeToggle unstyled radius="full" variant="solid" />);
		expect(screen.getByRole('button')).not.toHaveClass(
			'ms-rounded-full',
			'ms-border'
		);
	});

	test('should still toggle the theme when unstyled', async () => {
		render(<ThemeToggle unstyled />);

		fireEvent.click(screen.getByRole('button'));

		await waitFor(() => {
			expect(useThemeStore.getState().theme).toBe('light');
		});
	});

	test('should not start a view transition when the user agent is WebKitGTK and the prop is undefined', async () => {
		vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
			WEBKIT_GTK_USER_AGENT
		);
		const startViewTransition = mockViewTransition();
		render(<ThemeToggle />);

		fireEvent.click(screen.getByRole('button'));

		await waitFor(() => {
			expect(useThemeStore.getState().theme).toBe('light');
		});
		expect(startViewTransition).not.toHaveBeenCalled();
	});

	test('should start a view transition when the user agent is WebKitGTK and the prop is true', async () => {
		vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
			WEBKIT_GTK_USER_AGENT
		);
		const startViewTransition = mockViewTransition();
		render(<ThemeToggle isTransitionEnabled />);

		fireEvent.click(screen.getByRole('button'));

		await waitFor(() => {
			expect(startViewTransition).toHaveBeenCalledOnce();
		});
	});

	test('should start a view transition when the user agent is Chrome and the prop is undefined', async () => {
		vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(CHROME_USER_AGENT);
		const startViewTransition = mockViewTransition();
		render(<ThemeToggle />);

		fireEvent.click(screen.getByRole('button'));

		await waitFor(() => {
			expect(startViewTransition).toHaveBeenCalledOnce();
		});
	});
});
