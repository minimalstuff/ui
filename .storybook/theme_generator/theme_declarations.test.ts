import { describe, expect, test } from 'vitest';

import { buildStockValues } from '#storybook/theme_generator/build_stock_values.ts';
import {
	buildThemeStylesheet,
	changeTheme,
	EMPTY_THEME,
	listResolvedColorNames,
	parseThemeDeclarations,
} from '#storybook/theme_generator/theme_declarations.ts';
import { buildThemeReference } from '#theme/reference/build_theme_reference.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const STOCK = buildStockValues(buildThemeReference(TOKEN_MANIFEST, {}));

describe('buildStockValues', () => {
	test('should write a base colour under its two sources', () => {
		expect(STOCK.has('--ms-light-color-primary')).toBe(true);
		expect(STOCK.has('--ms-dark-color-primary')).toBe(true);
	});

	test('should write a shadow under one source per mode', () => {
		expect(STOCK.has('--ms-light-shadow-floating')).toBe(true);
		expect(STOCK.has('--ms-dark-shadow-floating')).toBe(true);
	});

	test('should write a token without a mode under its own name', () => {
		expect(STOCK.has('--ms-radius-md')).toBe(true);
		expect(STOCK.has('--ms-icon-close')).toBe(true);
	});

	test('should leave a derived colour out', () => {
		expect(STOCK.has('--ms-light-color-primary-hover')).toBe(false);
	});
});

describe('changeTheme', () => {
	test('should remove a declaration when the value is empty', () => {
		const theme = new Map([['--ms-radius-md', '1rem']]);

		const next = changeTheme(theme, { '--ms-radius-md': '' }, STOCK);

		expect(next.size).toBe(0);
	});

	test('should remove a declaration when the value is the stock one', () => {
		const stockRadius = STOCK.get('--ms-radius-md') ?? '';
		const theme = new Map([['--ms-radius-md', '1rem']]);

		const next = changeTheme(theme, { '--ms-radius-md': stockRadius }, STOCK);

		expect(next.size).toBe(0);
	});

	test('should keep the other declarations and not mutate the input', () => {
		const theme = new Map([['--ms-radius-lg', '1rem']]);

		const next = changeTheme(theme, { '--ms-radius-md': '2rem' }, STOCK);

		expect(next.get('--ms-radius-lg')).toBe('1rem');
		expect(next.get('--ms-radius-md')).toBe('2rem');
		expect(theme.size).toBe(1);
	});
});

describe('parseThemeDeclarations', () => {
	test('should read the --ms declarations whatever the selector and ignore the rest', () => {
		const css =
			':root { --ms-radius-md: 1rem; --other: red; } .dark { --ms-light-color-ink: #111; }';

		const theme = parseThemeDeclarations(css);

		expect([...theme]).toEqual([
			['--ms-radius-md', '1rem'],
			['--ms-light-color-ink', '#111'],
		]);
	});

	test('should keep a semicolon inside a quoted icon url', () => {
		const css =
			':root { --ms-icon-close: url("data:image/svg+xml;utf8,<svg/>"); }';

		expect(parseThemeDeclarations(css).get('--ms-icon-close')).toBe(
			'url("data:image/svg+xml;utf8,<svg/>")'
		);
	});
});

describe('buildThemeStylesheet', () => {
	test('should say nothing changed for the empty theme', () => {
		expect(buildThemeStylesheet(EMPTY_THEME)).toContain('Nothing changed');
	});

	test('should round-trip through the parser', () => {
		const theme = new Map([
			['--ms-light-color-primary', '#0f766e'],
			['--ms-radius-md', '1rem'],
		]);

		expect(parseThemeDeclarations(buildThemeStylesheet(theme))).toEqual(theme);
	});
});

describe('listResolvedColorNames', () => {
	test('should name the resolved colours that would apply to both modes', () => {
		const theme = new Map([
			['--ms-color-primary', 'red'],
			['--ms-light-color-primary', 'blue'],
		]);

		expect(listResolvedColorNames(theme)).toEqual(['--ms-color-primary']);
	});
});
