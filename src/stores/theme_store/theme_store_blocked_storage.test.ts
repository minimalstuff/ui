import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { startThemeSync, useThemeStore } from '#stores/theme_store/theme_store';

let stopThemeSync: (() => void) | undefined;

describe('useThemeStore with blocked storage', () => {
	beforeEach(() => {
		document.documentElement.classList.remove('dark');
		vi.spyOn(console, 'warn').mockImplementation(() => undefined);
		vi.stubGlobal(
			'matchMedia',
			vi.fn().mockReturnValue({
				matches: false,
				addEventListener: vi.fn<() => void>(),
				removeEventListener: vi.fn<() => void>(),
			})
		);
	});

	afterEach(() => {
		stopThemeSync?.();
		stopThemeSync = undefined;
		useThemeStore.setState({ theme: 'system' });
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	test('should fall back to system theme when localStorage access throws on start', () => {
		useThemeStore.setState({ theme: 'dark' });
		vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
			throw new DOMException('blocked', 'SecurityError');
		});

		stopThemeSync = startThemeSync();

		expect(useThemeStore.getState().theme).toBe('system');
	});

	test('should apply and set the theme when localStorage write throws', () => {
		vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
			throw new DOMException('quota', 'QuotaExceededError');
		});

		useThemeStore.getState().setTheme('dark');

		expect(useThemeStore.getState().theme).toBe('dark');
		expect(document.documentElement.classList.contains('dark')).toBe(true);
	});
});
