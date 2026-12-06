import type { StockValues } from '#storybook/theme_generator/build_stock_values.ts';
import { parseThemeSheet } from '#storybook/themes/parse_theme_sheet.ts';

/** What a theme sets: every `--ms-*` name with the value that differs from the stock one. */
export type ThemeDeclarations = ReadonlyMap<string, string>;

export const EMPTY_THEME: ThemeDeclarations = new Map();

const THEME_PROPERTY_PREFIX = '--ms-';
const RESOLVED_COLOR_PREFIX = '--ms-color-';
const NOTHING_CHANGED_COMMENT =
	'/* Nothing changed yet: the stock theme needs no stylesheet. */\n';
const SOURCES_ONLY_COMMENT =
	'/* Sources only: a resolved --ms-color-* on :root would apply to both modes. */';

/**
 * Applies changes to a theme. An empty value, or one equal to the stock
 * value, removes the declaration, so a theme only ever holds what differs.
 */
export function changeTheme(
	theme: ThemeDeclarations,
	changes: Readonly<Record<string, string>>,
	stock: StockValues
): ThemeDeclarations {
	const next = new Map(theme);
	for (const [name, value] of Object.entries(changes)) {
		if (value === '' || value === stock.get(name)) next.delete(name);
		else next.set(name, value);
	}
	return next;
}

/** The `--ms-*` declarations of a pasted stylesheet, whatever their selector. */
export function parseThemeDeclarations(css: string): ThemeDeclarations {
	return new Map(
		parseThemeSheet(css)
			.flatMap(({ declarations }) => declarations)
			.filter(({ name }) => name.startsWith(THEME_PROPERTY_PREFIX))
			.map(({ name, value }): [string, string] => [name, value])
	);
}

export function buildThemeStylesheet(theme: ThemeDeclarations): string {
	if (theme.size === 0) return NOTHING_CHANGED_COMMENT;
	const lines = Array.from(theme, ([name, value]) => `\t${name}: ${value};`);
	return `${SOURCES_ONLY_COMMENT}\n:root {\n${lines.join('\n')}\n}\n`;
}

/** A resolved colour written on `:root` beats the `.dark` mapping and so applies to both modes. */
export function listResolvedColorNames(theme: ThemeDeclarations): string[] {
	return Array.from(theme.keys()).filter((name) =>
		name.startsWith(RESOLVED_COLOR_PREFIX)
	);
}
