import { create } from 'storybook/theming';

import {
	getResolvedThemeFromPreference,
	type ThemePreference,
} from '#storybook/theme/index';

/**
 * The docs page paints its own surface on top of the canvas. It reuses the
 * overlay surface the canvas gets (`dark_canvas.css` and the style theme), so
 * the right padding the page scroll lock adds on `<html>` blends in instead
 * of showing a strip, and the page follows a style theme.
 */
const DOCS_THEMES = {
	light: create({
		base: 'light',
		appContentBg: 'var(--ms-light-color-surface-overlay)',
	}),
	dark: create({
		base: 'dark',
		appContentBg: 'var(--ms-dark-color-surface-overlay)',
	}),
};

export function getDocsTheme(preference: ThemePreference) {
	return DOCS_THEMES[getResolvedThemeFromPreference(preference)];
}
