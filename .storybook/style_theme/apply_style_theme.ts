import {
	deriveSheet,
	exampleThemes,
	probeSheet,
} from 'virtual:ms-theme-sheets';

import { buildStyleThemeSheet } from '#storybook/style_theme/build_style_theme_sheet.ts';
import { isTestRun } from '#storybook/style_theme/is_test_run.ts';
import { pickStyleThemeSelection } from '#storybook/style_theme/pick_style_theme_selection.ts';
import type { StyleThemeSelection } from '#storybook/style_theme/style_theme.ts';
import {
	getStoredDeriveSetting,
	getStoredStyleTheme,
} from '#storybook/style_theme/style_theme_storage.ts';

const STYLE_ELEMENT_ID = 'ms-style-theme';

function setStyleSheet(sheet: string): void {
	const existing = document.getElementById(STYLE_ELEMENT_ID);
	if (sheet === '') {
		existing?.remove();
		return;
	}
	const element = existing ?? document.createElement('style');
	element.id = STYLE_ELEMENT_ID;
	if (element.textContent !== sheet) element.textContent = sheet;
	if (!element.isConnected) document.head.append(element);
}

/** Puts the stylesheet of a selection in the preview document, which holds the canvas and every docs page; safe to call on every render. */
export function applyStyleTheme(
	requested: Readonly<{ theme: unknown; derive: unknown }>
): StyleThemeSelection {
	const selection = pickStyleThemeSelection(requested, isTestRun());
	setStyleSheet(
		buildStyleThemeSheet(selection, {
			derive: deriveSheet,
			probe: probeSheet,
			examples: exampleThemes,
		})
	);
	return selection;
}

/** Applies what the storage holds, as the preview module loads and before anything renders, so the first paint already has the theme. */
export function applyStoredStyleTheme(): void {
	applyStyleTheme({
		theme: getStoredStyleTheme(),
		derive: getStoredDeriveSetting(),
	});
}
