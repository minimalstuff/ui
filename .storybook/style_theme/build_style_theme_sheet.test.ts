import { describe, expect, test } from 'vitest';

import {
	buildStyleThemeSheet,
	type StyleThemeSheets,
} from '#storybook/style_theme/build_style_theme_sheet.ts';

const SHEETS: StyleThemeSheets = {
	derive: '@supports (color: red) { html { --derive: 1 } }',
	probe: ':root { --probe: 1 }',
	examples: { warm: ':root { --warm: 1 }' },
};

describe('buildStyleThemeSheet', () => {
	test('should give nothing for the default theme, derive or not', () => {
		expect(
			buildStyleThemeSheet({ theme: 'default', derive: 'on' }, SHEETS)
		).toBe('');
	});

	test('should put derive.css before the tokens of an example theme when it is on', () => {
		const sheet = buildStyleThemeSheet({ theme: 'warm', derive: 'on' }, SHEETS);

		expect(sheet.indexOf('--derive')).toBeGreaterThanOrEqual(0);
		expect(sheet.indexOf('--derive')).toBeLessThan(sheet.indexOf('--warm'));
	});

	test('should leave derive.css out of an example theme when it is off', () => {
		const sheet = buildStyleThemeSheet(
			{ theme: 'warm', derive: 'off' },
			SHEETS
		);

		expect(sheet).toContain('--warm');
		expect(sheet).not.toContain('--derive');
	});

	test('should leave derive.css out of the probe theme, which sets every token', () => {
		const sheet = buildStyleThemeSheet(
			{ theme: 'probe', derive: 'on' },
			SHEETS
		);

		expect(sheet).toContain('--probe');
		expect(sheet).not.toContain('--derive');
	});

	test('should paint the page with the overlay surface and the ink of the theme', () => {
		const sheet = buildStyleThemeSheet({ theme: 'warm', derive: 'on' }, SHEETS);

		expect(sheet).toContain(
			'background-color: var(--ms-color-surface-overlay)'
		);
		expect(sheet).toContain('color: var(--ms-color-ink)');
	});

	test('should give nothing for an example theme the sheets do not hold', () => {
		expect(
			buildStyleThemeSheet({ theme: 'compact', derive: 'on' }, SHEETS)
		).toBe('');
	});
});
