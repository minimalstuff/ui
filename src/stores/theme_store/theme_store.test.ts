import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { startThemeSync, useThemeStore } from '#stores/theme_store/theme_store';

type MediaQueryMock = {
	matches: boolean;
	addEventListener: ReturnType<typeof vi.fn>;
	removeEventListener: ReturnType<typeof vi.fn>;
};

const LIGHT_COLOR = '#ffffff';
const DARK_COLOR = '#0b0b0b';

let mediaQueryMock: MediaQueryMock;
let stopThemeSync: (() => void) | undefined;

function isDocumentDark() {
	return document.documentElement.classList.contains('dark');
}

function dispatchStorageEvent(key: string, newValue: string | null) {
	globalThis.dispatchEvent(new StorageEvent('storage', { key, newValue }));
}

function triggerSystemThemeChange() {
	for (const [eventName, handler] of mediaQueryMock.addEventListener.mock
		.calls) {
		if (eventName === 'change') (handler as () => void)();
	}
}

function startSync() {
	stopThemeSync = startThemeSync();
	return stopThemeSync;
}

beforeEach(() => {
	mediaQueryMock = {
		matches: false,
		addEventListener: vi.fn<() => void>(),
		removeEventListener: vi.fn<() => void>(),
	};
	vi.stubGlobal('matchMedia', vi.fn().mockReturnValue(mediaQueryMock));
	vi.spyOn(console, 'warn').mockImplementation(() => undefined);
	document.documentElement.classList.remove('dark');
});

afterEach(() => {
	stopThemeSync?.();
	stopThemeSync = undefined;
	useThemeStore.setState({ theme: 'system' });
	localStorage.clear();
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('importing the theme store module', () => {
	test('should change nothing in the document and add no listener', async () => {
		localStorage.setItem('theme', 'dark');
		const windowListener = vi.spyOn(globalThis, 'addEventListener');
		vi.resetModules();

		await import('#stores/theme_store/theme_store');

		expect(isDocumentDark()).toBe(false);
		expect(windowListener).not.toHaveBeenCalled();
		expect(mediaQueryMock.addEventListener).not.toHaveBeenCalled();
	});

	test('should leave the theme-color meta untouched', async () => {
		const meta = document.createElement('meta');
		meta.setAttribute('name', 'theme-color');
		meta.setAttribute('content', '#123456');
		meta.setAttribute('data-light', LIGHT_COLOR);
		meta.setAttribute('data-dark', DARK_COLOR);
		document.head.append(meta);
		localStorage.setItem('theme', 'dark');
		vi.resetModules();

		await import('#stores/theme_store/theme_store');

		expect(meta.getAttribute('content')).toBe('#123456');
		meta.remove();
	});

	test('should initialize the store from the stored theme', async () => {
		localStorage.setItem('theme', 'dark');
		vi.resetModules();

		const module = await import('#stores/theme_store/theme_store');

		expect(module.useThemeStore.getState().theme).toBe('dark');
	});
});

describe('startThemeSync', () => {
	test('should apply the stored theme to the document and set the store state', () => {
		localStorage.setItem('theme', 'dark');

		startSync();

		expect(isDocumentDark()).toBe(true);
		expect(useThemeStore.getState().theme).toBe('dark');
	});

	test('should return the same function and add no listener when called while started', () => {
		const firstCleanup = startSync();
		const addCallCount = mediaQueryMock.addEventListener.mock.calls.length;

		const secondCleanup = startThemeSync();

		expect(secondCleanup).toBe(firstCleanup);
		expect(mediaQueryMock.addEventListener).toHaveBeenCalledTimes(addCallCount);
	});

	test('should remove both listeners when the cleanup is called', () => {
		const windowListener = vi.spyOn(globalThis, 'removeEventListener');

		startSync()();

		expect(windowListener).toHaveBeenCalledWith(
			'storage',
			expect.any(Function)
		);
		expect(mediaQueryMock.removeEventListener).toHaveBeenCalledWith(
			'change',
			expect.any(Function)
		);
	});

	test('should apply a storage event after a cleanup and a new start', () => {
		startSync()();
		startSync();

		dispatchStorageEvent('theme', 'dark');

		expect(isDocumentDark()).toBe(true);
		expect(useThemeStore.getState().theme).toBe('dark');
	});

	test('should not stop the new sync when an old cleanup is called again', () => {
		const firstCleanup = startSync();
		firstCleanup();
		const secondCleanup = startSync();

		firstCleanup();

		expect(startThemeSync()).toBe(secondCleanup);
	});

	test('should react to a storage event from another tab', () => {
		startSync();

		dispatchStorageEvent('theme', 'dark');

		expect(useThemeStore.getState().theme).toBe('dark');
		expect(isDocumentDark()).toBe(true);
	});

	test('should ignore a storage event for another key', () => {
		startSync();
		useThemeStore.getState().setTheme('light');

		dispatchStorageEvent('unrelated', 'dark');

		expect(useThemeStore.getState().theme).toBe('light');
		expect(isDocumentDark()).toBe(false);
	});

	test('should fall back to system when a storage event carries an invalid value', () => {
		startSync();
		useThemeStore.getState().setTheme('dark');

		dispatchStorageEvent('theme', 'not-a-theme');

		expect(useThemeStore.getState().theme).toBe('system');
		expect(isDocumentDark()).toBe(false);
	});

	test('should apply the OS preference when it changes while the theme is system', () => {
		startSync();

		mediaQueryMock.matches = true;
		triggerSystemThemeChange();

		expect(isDocumentDark()).toBe(true);
	});

	test('should ignore an OS preference change while the theme is not system', () => {
		startSync();
		useThemeStore.getState().setTheme('light');

		mediaQueryMock.matches = true;
		triggerSystemThemeChange();

		expect(isDocumentDark()).toBe(false);
	});
});

describe('setTheme', () => {
	test('should add the dark class and persist for the dark theme', () => {
		useThemeStore.getState().setTheme('dark');

		expect(isDocumentDark()).toBe(true);
		expect(localStorage.getItem('theme')).toBe('dark');
		expect(useThemeStore.getState().theme).toBe('dark');
	});

	test('should remove the dark class for the light theme', () => {
		document.documentElement.classList.add('dark');

		useThemeStore.getState().setTheme('light');

		expect(isDocumentDark()).toBe(false);
	});

	test('should apply the OS preference for the system theme', () => {
		mediaQueryMock.matches = true;

		useThemeStore.getState().setTheme('system');

		expect(isDocumentDark()).toBe(true);
	});
});

describe('theme-color meta', () => {
	let meta: HTMLMetaElement;

	beforeEach(() => {
		meta = document.createElement('meta');
		meta.setAttribute('name', 'theme-color');
		meta.setAttribute('content', LIGHT_COLOR);
		meta.setAttribute('data-light', LIGHT_COLOR);
		meta.setAttribute('data-dark', DARK_COLOR);
		document.head.append(meta);
	});

	afterEach(() => {
		meta.remove();
	});

	test('should set the meta to the dark color when setTheme is called with dark', () => {
		useThemeStore.getState().setTheme('dark');

		expect(meta.getAttribute('content')).toBe(DARK_COLOR);
	});

	test('should set the meta to the light color when setTheme is called with light', () => {
		meta.setAttribute('content', DARK_COLOR);

		useThemeStore.getState().setTheme('light');

		expect(meta.getAttribute('content')).toBe(LIGHT_COLOR);
	});

	test('should set the meta from the stored theme when the sync starts', () => {
		localStorage.setItem('theme', 'dark');

		startSync();

		expect(meta.getAttribute('content')).toBe(DARK_COLOR);
	});

	test('should update the meta when a storage event announces another theme', () => {
		startSync();

		dispatchStorageEvent('theme', 'dark');

		expect(meta.getAttribute('content')).toBe(DARK_COLOR);
	});

	test('should update the meta when the OS preference changes while the theme is system', () => {
		startSync();

		mediaQueryMock.matches = true;
		triggerSystemThemeChange();

		expect(meta.getAttribute('content')).toBe(DARK_COLOR);
	});

	test('should leave a meta without data attributes untouched when the theme changes', () => {
		meta.removeAttribute('data-dark');
		meta.setAttribute('content', '#123456');

		useThemeStore.getState().setTheme('dark');

		expect(meta.getAttribute('content')).toBe('#123456');
	});
});
