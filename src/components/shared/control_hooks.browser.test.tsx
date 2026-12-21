import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { SplitButton } from '#components/split_button/split_button';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { startThemeSync } from '#stores/theme_store/theme_store';
import { readStyle, withTokens } from '#testing/play_tokens.ts';

const THEME_TOGGLE_COLOURS = {
	light: 'rgb(1, 2, 3)',
	dark: 'rgb(4, 5, 6)',
	system: 'rgb(7, 8, 9)',
} as const;
const ALPHA_PATTERN = /\/\s*([\d.]+)\)/;
const DEFAULT_DIVIDER_ALPHA = 0.25;

let stopThemeSync: () => void;

beforeEach(() => {
	stopThemeSync = startThemeSync();
});

afterEach(() => {
	stopThemeSync();
});

function findThemeToggleIcon(container: HTMLElement): Promise<HTMLElement> {
	return waitFor(() => {
		const icon = container.querySelector<HTMLElement>(
			'[class*="ms-theme-toggle-"]'
		);
		if (!icon) throw new Error('the theme toggle has no coloured icon yet');
		return icon;
	});
}

function readAlpha(colour: string): number {
	const alpha = ALPHA_PATTERN.exec(colour)?.[1];
	return alpha === undefined ? 1 : Number(alpha);
}

describe('Control component hooks', () => {
	it('should read the Button font weight hook', async () => {
		render(<Button>Save</Button>);
		const button = screen.getByRole('button');

		expect(readStyle(button, 'font-weight')).toBe('500');
		await withTokens({ '--ms-button-font-weight': '800' }, () =>
			expect(readStyle(button, 'font-weight')).toBe('800')
		);
	});

	it('should make the Button font weight follow a semantic token set locally', () => {
		render(<Button className="[--ms-font-weight-medium:900]">Save</Button>);

		expect(readStyle(screen.getByRole('button'), 'font-weight')).toBe('900');
	});

	it('should read the ThemeToggle colour hook of the current mode', async () => {
		const { container } = render(<ThemeToggle />);
		const icon = await findThemeToggleIcon(container);
		const mode = /ms-theme-toggle-(light|dark|system)/.exec(
			icon.className
		)?.[1];
		if (mode !== 'light' && mode !== 'dark' && mode !== 'system') {
			throw new Error('the theme toggle has no known mode');
		}

		await withTokens(
			{
				'--ms-theme-toggle-light-color': THEME_TOGGLE_COLOURS.light,
				'--ms-theme-toggle-dark-color': THEME_TOGGLE_COLOURS.dark,
				'--ms-theme-toggle-system-color': THEME_TOGGLE_COLOURS.system,
			},
			() => expect(readStyle(icon, 'color')).toBe(THEME_TOGGLE_COLOURS[mode])
		);
	});

	it('should make the ThemeToggle colour follow a semantic token set locally', async () => {
		const { container } = render(
			<div className="[--ms-color-warning-ink:rgb(9,8,7)] [--ms-color-ink-muted:rgb(9,8,7)] [--ms-color-primary-ink:rgb(9,8,7)]">
				<ThemeToggle />
			</div>
		);
		const icon = await findThemeToggleIcon(container);

		expect(readStyle(icon, 'color')).toBe('rgb(9, 8, 7)');
	});

	it('should read the SplitButton quiet divider opacity hook', async () => {
		render(
			<SplitButton menu={null} menuLabel="More" variant="ghost">
				Save
			</SplitButton>
		);
		const trigger = screen.getByRole('button', { name: 'More' });
		const defaultAlpha = readAlpha(readStyle(trigger, 'border-left-color'));

		await withTokens({ '--ms-split-button-quiet-divider-opacity': '80%' }, () =>
			expect(
				readAlpha(readStyle(trigger, 'border-left-color'))
			).toBeGreaterThan(defaultAlpha)
		);
		expect(defaultAlpha).toBeCloseTo(DEFAULT_DIVIDER_ALPHA, 2);
	});
});
