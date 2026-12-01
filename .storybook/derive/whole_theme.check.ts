import { describe, expect, test } from 'vitest';
import { commands } from 'vitest/browser';

import { buildThemeSheet } from '#storybook/derive/build_theme_sheet.ts';
import { enterColorMode } from '#storybook/derive/enter_color_mode.ts';
import { findColorsOutOfTolerance } from '#storybook/derive/find_colors_out_of_tolerance.ts';
import { installStyleSheets } from '#storybook/derive/install_style_sheets.ts';
import { loadDeriveFixture } from '#storybook/derive/load_derive_fixture.ts';
import { parseComputedColor } from '#storybook/derive/parse_computed_color.ts';
import { readDerivedColors } from '#storybook/derive/read_derived_colors.ts';
import { readTokenColor } from '#storybook/derive/read_token_color.ts';
import { removeStyleSheets } from '#storybook/derive/remove_style_sheets.ts';
import { THEME_BASES } from '#storybook/derive/theme_bases.ts';
import { READABILITY_EXCEPTIONS } from '#theme/derive/readability_exceptions.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];
const SURFACE = '--ms-color-surface';
const HAND_SET_HOVER = 'rgb(0, 255, 0)';
const PRIMARY_HOVER = '--ms-color-primary-hover';

describe.each(COLOR_MODES)('derive.css over a whole theme, %s mode', (mode) => {
	const readFixture = loadDeriveFixture();

	function readPageColors() {
		return readDerivedColors(document.body, readFixture());
	}

	function readExceptions(): Readonly<Record<string, number>> {
		return Object.fromEntries(
			Object.entries(READABILITY_EXCEPTIONS)
				.filter(([key]) => key.endsWith(` ${mode}`))
				.map(([key, tolerance]) => [key.replace(` ${mode}`, ''), tolerance])
		);
	}

	function readNames(): readonly string[] {
		return readFixture().derivedTokens.map(({ name }) => name);
	}

	test('should leave every derived token within 0.02 of its stock colour when no theme is set', () => {
		const { styleSheet, deriveSheet } = readFixture();
		installStyleSheets([styleSheet]);
		enterColorMode(mode);
		const stock = readPageColors();

		installStyleSheets([deriveSheet]);
		const derived = readPageColors();

		expect(
			findColorsOutOfTolerance(
				derived,
				stock,
				readNames(),
				readTokenColor(document.body, SURFACE),
				readExceptions()
			)
		).toEqual([]);
	});

	test('should make the derived tokens follow the base sources a theme sets on :root', async () => {
		const { styleSheet, deriveSheet } = readFixture();
		installStyleSheets([styleSheet, deriveSheet, buildThemeSheet(THEME_BASES)]);
		enterColorMode(mode);
		const expected = await commands.deriveExpectedColors({
			mode,
			bases: THEME_BASES,
		});

		expect(
			findColorsOutOfTolerance(
				readPageColors(),
				expected,
				readNames(),
				readTokenColor(document.body, SURFACE)
			)
		).toEqual([]);
	});

	test('should leave the derived tokens on their stock colours without derive.css', () => {
		const { styleSheet } = readFixture();
		installStyleSheets([styleSheet]);
		enterColorMode(mode);
		const stock = readPageColors();
		const stockPrimary = readTokenColor(document.body, '--ms-color-primary');

		installStyleSheets([buildThemeSheet(THEME_BASES)]);

		expect(readPageColors()).toEqual(stock);
		expect(readTokenColor(document.body, '--ms-color-primary')).not.toEqual(
			stockPrimary
		);
	});

	test('should keep a derived source the theme sets by hand and recompute the others', async () => {
		const { styleSheet, deriveSheet } = readFixture();
		const handSet = `:root{${getModeSourceName(PRIMARY_HOVER, mode)}:${HAND_SET_HOVER};}`;
		installStyleSheets([
			styleSheet,
			deriveSheet,
			buildThemeSheet(THEME_BASES),
			handSet,
		]);
		enterColorMode(mode);
		const expected = await commands.deriveExpectedColors({
			mode,
			bases: THEME_BASES,
		});

		const colors = readPageColors();

		expect(colors[PRIMARY_HOVER]).toEqual(parseComputedColor(HAND_SET_HOVER));
		expect(
			findColorsOutOfTolerance(
				colors,
				expected,
				readNames().filter((name) => name !== PRIMARY_HOVER),
				readTokenColor(document.body, SURFACE)
			)
		).toEqual([]);
	});

	test('should give the same colours whether derive.css loads before or after style.css', () => {
		const { styleSheet, deriveSheet } = readFixture();
		const theme = buildThemeSheet(THEME_BASES);
		installStyleSheets([styleSheet, deriveSheet, theme]);
		enterColorMode(mode);
		const deriveLast = readPageColors();
		removeStyleSheets();

		installStyleSheets([deriveSheet, styleSheet, theme]);
		const deriveFirst = readPageColors();

		expect(deriveFirst).toEqual(deriveLast);
	});
});
