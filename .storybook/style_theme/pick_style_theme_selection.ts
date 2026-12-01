import {
	DEFAULT_DERIVE_SETTING,
	DEFAULT_STYLE_THEME,
	isDeriveSetting,
	isStyleTheme,
	type StyleThemeSelection,
} from '#storybook/style_theme/style_theme.ts';

/**
 * The selection to apply for what the toolbar or the storage holds. A test
 * run (`test:stories`, the style snapshot and the style check) always gets the
 * default theme, whatever is stored: its measures are of the library's own
 * stylesheet.
 */
export function pickStyleThemeSelection(
	requested: Readonly<{ theme: unknown; derive: unknown }>,
	isTestRun: boolean
): StyleThemeSelection {
	if (isTestRun) {
		return { theme: DEFAULT_STYLE_THEME, derive: DEFAULT_DERIVE_SETTING };
	}
	return {
		theme: isStyleTheme(requested.theme)
			? requested.theme
			: DEFAULT_STYLE_THEME,
		derive: isDeriveSetting(requested.derive)
			? requested.derive
			: DEFAULT_DERIVE_SETTING,
	};
}
