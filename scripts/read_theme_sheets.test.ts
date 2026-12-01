import { describe, expect, test } from 'vitest';

import { readThemeSheets } from '#node-scripts/read_theme_sheets.ts';

describe('readThemeSheets', () => {
	const sheets = readThemeSheets();

	test('should generate derive.css from the manifest', () => {
		expect(sheets.deriveSheet).toContain('@supports');
		expect(sheets.deriveSheet).toContain('data-ms-theme');
	});

	test('should generate the probe theme on :root', () => {
		expect(sheets.probeSheet.startsWith(':root{')).toBe(true);
	});

	test('should read each example theme file under its name', () => {
		expect(Object.keys(sheets.exampleThemes)).toEqual(['compact', 'warm']);
		expect(sheets.exampleThemes.warm).toContain('--ms-light-color-primary');
	});
});
