import { expect, test } from 'vitest';

import { buildThemeSheet } from '#storybook/derive/build_theme_sheet.ts';
import { installStyleSheets } from '#storybook/derive/install_style_sheets.ts';
import { loadDeriveFixture } from '#storybook/derive/load_derive_fixture.ts';
import { readTokenColor } from '#storybook/derive/read_token_color.ts';
import { THEME_BASES } from '#storybook/derive/theme_bases.ts';

const PRIMARY_HOVER = '--ms-color-primary-hover';

const readFixture = loadDeriveFixture();

test('should write the guard with calc() on a channel of a relative colour', () => {
	expect(readFixture().guardCondition).toMatch(/oklch\(from red [^)]*calc\(l/);
	expect(readFixture().deriveSheet.replaceAll(' ', '')).toContain(
		'@supports(color:oklch(fromredcalc(l-0.1)ch))'
	);
});

test('should apply the derived rules in this browser exactly when it passes the guard', () => {
	const { styleSheet, deriveSheet, guardCondition } = readFixture();
	const passesGuard = CSS.supports(guardCondition);
	installStyleSheets([styleSheet]);
	const stock = readTokenColor(document.body, PRIMARY_HOVER);

	installStyleSheets([deriveSheet, buildThemeSheet(THEME_BASES)]);
	const withTheme = readTokenColor(document.body, PRIMARY_HOVER);

	console.info(`${navigator.userAgent} passes the guard: ${passesGuard}`);
	expect(withTheme.lightness !== stock.lightness).toBe(passesGuard);
});
