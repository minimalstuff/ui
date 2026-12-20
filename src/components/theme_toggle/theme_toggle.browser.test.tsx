import { render, waitFor, within } from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { UnstyledExample } from '#components/theme_toggle/examples/unstyled.example';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { startThemeSync, useThemeStore } from '#stores/theme_store/theme_store';
import type { Theme } from '#types/theme';

function ThemeToggleWithTheme({ theme }: Readonly<{ theme: Theme }>) {
	useEffect(() => {
		const { theme: previousTheme, setTheme } = useThemeStore.getState();
		setTheme(theme);
		return () => setTheme(previousTheme);
	}, [theme]);

	return <ThemeToggle />;
}

describe('ThemeToggle', () => {
	let stopThemeSync: () => void;

	beforeEach(() => {
		stopThemeSync = startThemeSync();
	});

	afterEach(() => {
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
			const { container } = render(<ThemeToggleWithTheme theme={theme} />);

			await waitFor(() =>
				expect(
					container.querySelector(`.ms-icon-theme-${theme}`)
				).not.toBeNull()
			);
		}
	);
});
