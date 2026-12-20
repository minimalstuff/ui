import { act, render, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { UnstyledExample } from '#components/theme_toggle/examples/unstyled.example';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { startThemeSync, useThemeStore } from '#stores/theme_store/theme_store';
import type { Theme } from '#types/theme';

describe('ThemeToggle', () => {
	let stopThemeSync: () => void;
	let initialTheme: Theme;

	beforeEach(() => {
		initialTheme = useThemeStore.getState().theme;
		stopThemeSync = startThemeSync();
	});

	afterEach(() => {
		act(() => useThemeStore.getState().setTheme(initialTheme));
		stopThemeSync();
	});

	it('should keep the accessible name of an unstyled toggle and leave out its border', () => {
		const { container } = render(<UnstyledExample />);

		const button = within(container).getByRole('button');

		expect(button).toHaveAccessibleName(/Switch to .* theme/);
		expect(button).not.toHaveClass('ms-border');
	});

	it.each<Theme>(['light', 'dark'])(
		'should draw the %s icon when the theme is set to it',
		async (theme) => {
			act(() => useThemeStore.getState().setTheme(theme));

			const { container } = render(<ThemeToggle />);

			await waitFor(() =>
				expect(
					container.querySelector(`.ms-icon-theme-${theme}`)
				).not.toBeNull()
			);
		}
	);
});
