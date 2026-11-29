import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

async function loadThemeStore() {
	vi.resetModules();
	return import('#stores/theme_store/theme_store');
}

function ThemeReader({
	useThemeStore,
}: Readonly<{
	useThemeStore: Awaited<ReturnType<typeof loadThemeStore>>['useThemeStore'];
}>) {
	return <span>{useThemeStore((state) => state.theme)}</span>;
}

describe('theme sync warning', () => {
	let warn: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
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
		vi.unstubAllGlobals();
		vi.unstubAllEnvs();
		vi.restoreAllMocks();
	});

	test('should warn once when components subscribe while the sync was never started', async () => {
		const { useThemeStore } = await loadThemeStore();

		render(<ThemeReader useThemeStore={useThemeStore} />);
		render(<ThemeReader useThemeStore={useThemeStore} />);

		expect(warn).toHaveBeenCalledOnce();
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('[@minimalstuff/ui]')
		);
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('startThemeSync()')
		);
	});

	test('should not warn when the sync is started before a component subscribes', async () => {
		const { useThemeStore, startThemeSync } = await loadThemeStore();
		const stopThemeSync = startThemeSync();

		render(<ThemeReader useThemeStore={useThemeStore} />);

		expect(warn).not.toHaveBeenCalled();
		stopThemeSync();
	});

	test('should not warn in production', async () => {
		vi.stubEnv('NODE_ENV', 'production');
		const { useThemeStore } = await loadThemeStore();

		render(<ThemeReader useThemeStore={useThemeStore} />);

		expect(warn).not.toHaveBeenCalled();
	});

	test('should warn once when setTheme is called while the sync was never started', async () => {
		const { useThemeStore } = await loadThemeStore();

		useThemeStore.getState().setTheme('dark');
		useThemeStore.getState().setTheme('light');

		expect(warn).toHaveBeenCalledOnce();
	});

	test('should not warn when setTheme is called while the sync is started', async () => {
		const { useThemeStore, startThemeSync } = await loadThemeStore();
		const stopThemeSync = startThemeSync();

		useThemeStore.getState().setTheme('dark');

		expect(warn).not.toHaveBeenCalled();
		stopThemeSync();
	});

	test('should keep getState, setState and subscribe working', async () => {
		const { useThemeStore } = await loadThemeStore();
		const listener = vi.fn<() => void>();
		const unsubscribe = useThemeStore.subscribe(listener);

		useThemeStore.setState({ theme: 'light' });
		unsubscribe();

		expect(listener).toHaveBeenCalledOnce();
		expect(useThemeStore.getState().theme).toBe('light');
	});
});
