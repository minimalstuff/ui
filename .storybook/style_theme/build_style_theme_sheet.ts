import type { StyleThemeSelection } from '#storybook/style_theme/style_theme.ts';

export type StyleThemeSheets = {
	readonly derive: string;
	readonly probe: string;
	readonly examples: Readonly<Record<string, string>>;
};

/**
 * What a theme other than the default also paints: the page takes the
 * overlay surface and the main text colour, the way an app's page does, so
 * the canvas and the docs pages follow the theme and not only the components.
 */
const PAGE_PAINT = `:root, :root body {
	background-color: var(--ms-color-surface-overlay);
	color: var(--ms-color-ink);
}`;

function readThemeSheet(
	{ theme, derive }: Readonly<StyleThemeSelection>,
	sheets: Readonly<StyleThemeSheets>
): string {
	if (theme === 'default') return '';
	if (theme === 'probe') return sheets.probe;
	const example = sheets.examples[theme];
	if (example === undefined) return '';
	return derive === 'on' ? `${sheets.derive}\n${example}` : example;
}

/**
 * The stylesheet the whole docs gets for a selection: derive.css (when asked
 * and when the theme is an example theme, the others set every token
 * themselves), the theme's tokens, and the paint of the page. Empty for the
 * default theme, which is the library's own stylesheet.
 */
export function buildStyleThemeSheet(
	selection: Readonly<StyleThemeSelection>,
	sheets: Readonly<StyleThemeSheets>
): string {
	const themeSheet = readThemeSheet(selection, sheets);
	if (themeSheet === '') return '';
	return `${themeSheet}\n${PAGE_PAINT}\n`;
}
