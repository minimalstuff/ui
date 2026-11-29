import type { StateCreator } from 'zustand';

const WARNING_MESSAGE =
	'[@minimalstuff/ui] The theme store is used but startThemeSync() was never called: the theme will not follow other tabs or the OS. Call startThemeSync() once at startup, before rendering.';

let hasWarned = false;

/** Development only: logs the missing-sync warning, once per page load. */
export function warnThemeSyncNotStarted(): void {
	if (process.env.NODE_ENV === 'production') return;
	if (hasWarned) return;
	hasWarned = true;
	console.warn(WARNING_MESSAGE);
}

/**
 * Development only: wraps `api.subscribe` so the first subscription made while
 * the theme sync is not started logs a single warning.
 */
export function warnWhenThemeSyncNotStarted<TState>(
	initializer: StateCreator<TState, [], []>,
	isSyncStarted: () => boolean
): StateCreator<TState, [], []> {
	return (set, get, api) => {
		const subscribe = api.subscribe;
		api.subscribe = (listener) => {
			if (!isSyncStarted()) warnThemeSyncNotStarted();
			return subscribe(listener);
		};
		return initializer(set, get, api);
	};
}
