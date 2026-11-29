import { create } from 'zustand';

import { THEME_STORAGE_KEY } from '#stores/theme_store/theme_storage_key';
import {
	warnThemeSyncNotStarted,
	warnWhenThemeSyncNotStarted,
} from '#stores/theme_store/theme_sync_warning';
import type { Theme } from '#types/theme';

function isTheme(value: string | null): value is Theme {
	return value === 'light' || value === 'dark' || value === 'system';
}

function isBrowserEnvironment() {
	return (
		typeof globalThis.window !== 'undefined' &&
		typeof globalThis.document !== 'undefined'
	);
}

const THEME_COLOR_META_SELECTOR =
	'meta[name="theme-color"][data-light][data-dark]';

function syncThemeColorMetas(isDark: boolean) {
	const attributeName = isDark ? 'data-dark' : 'data-light';
	for (const meta of document.querySelectorAll(THEME_COLOR_META_SELECTOR)) {
		meta.setAttribute('content', meta.getAttribute(attributeName) ?? '');
	}
}

function applyThemeToDocument(theme: Theme) {
	const systemPrefersDark = window.matchMedia(
		'(prefers-color-scheme: dark)'
	).matches;
	const isDark = theme === 'dark' || (theme === 'system' && systemPrefersDark);
	document.documentElement.classList.toggle('dark', isDark);
	syncThemeColorMetas(isDark);
}

function readStoredTheme(): Theme {
	if (!isBrowserEnvironment()) return 'system';
	try {
		const storedTheme = globalThis.localStorage.getItem(THEME_STORAGE_KEY);
		return isTheme(storedTheme) ? storedTheme : 'system';
	} catch {
		return 'system';
	}
}

function writeStoredTheme(theme: Theme) {
	if (!isBrowserEnvironment()) return;
	try {
		globalThis.localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		return;
	}
}

interface ThemeStore {
	theme: Theme;
	setTheme: (theme: Theme) => void;
}

const SYSTEM_DARK_QUERY = '(prefers-color-scheme: dark)';

let stopSync: (() => void) | undefined;

export const useThemeStore = create<ThemeStore>()(
	warnWhenThemeSyncNotStarted(
		(set) => ({
			theme: readStoredTheme(),
			setTheme: (theme) => {
				if (stopSync === undefined) warnThemeSyncNotStarted();
				applyThemeToDocument(theme);

				writeStoredTheme(theme);

				set({ theme });
			},
		}),
		() => stopSync !== undefined
	)
);

function noop() {
	return;
}

function handleStorageEvent(event: StorageEvent) {
	if (event.key !== THEME_STORAGE_KEY) return;

	const nextTheme = isTheme(event.newValue) ? event.newValue : 'system';
	applyThemeToDocument(nextTheme);
	useThemeStore.setState({ theme: nextTheme });
}

function handleSystemThemeChange() {
	if (useThemeStore.getState().theme !== 'system') return;
	applyThemeToDocument('system');
}

function listenToThemeChanges(): () => void {
	const systemDarkQuery = globalThis.matchMedia(SYSTEM_DARK_QUERY);
	globalThis.addEventListener('storage', handleStorageEvent);
	systemDarkQuery.addEventListener('change', handleSystemThemeChange);

	return () => {
		globalThis.removeEventListener('storage', handleStorageEvent);
		systemDarkQuery.removeEventListener('change', handleSystemThemeChange);
	};
}

/**
 * Applies the stored theme to the document and keeps the theme store in sync
 * with other tabs (`storage` event) and with the OS (`prefers-color-scheme`
 * while the theme is `system`). Call it once at startup, before the first
 * render, at module level in the client entry only. Never call it from a
 * component effect (`useEffect`, `useLayoutEffect`): child effects run first,
 * so components would subscribe before it and the development warning would
 * fire. It does nothing on the server.
 *
 * Idempotent: while started, further calls install nothing and return the same
 * cleanup function. The cleanup removes the listeners and lets a later call
 * start again (React StrictMode mount, unmount, mount).
 */
export function startThemeSync(): () => void {
	if (stopSync) return stopSync;
	if (!isBrowserEnvironment()) return noop;

	const storedTheme = readStoredTheme();
	applyThemeToDocument(storedTheme);
	useThemeStore.setState({ theme: storedTheme });

	const removeListeners = listenToThemeChanges();
	const stopCurrentSync = () => {
		removeListeners();
		if (stopSync === stopCurrentSync) stopSync = undefined;
	};
	stopSync = stopCurrentSync;
	return stopCurrentSync;
}
