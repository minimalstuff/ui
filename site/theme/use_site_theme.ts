import {
	deriveSheet,
	exampleThemes,
	probeSheet,
} from 'virtual:ms-theme-sheets';
import { create } from 'zustand';

import { isSiteTheme, type SiteTheme } from '#site/theme/site_theme.ts';
import { buildStyleThemeSheet } from '#storybook/style_theme/build_style_theme_sheet.ts';

const STORAGE_KEY = 'ms-site-style-theme';
const STYLE_ELEMENT_ID = 'ms-style-theme';

function applySiteTheme(theme: SiteTheme): void {
	const element =
		document.getElementById(STYLE_ELEMENT_ID) ??
		document.head.appendChild(document.createElement('style'));
	element.id = STYLE_ELEMENT_ID;
	element.textContent = buildStyleThemeSheet(
		{ theme, derive: 'on' },
		{ derive: deriveSheet, probe: probeSheet, examples: exampleThemes }
	);
}

function readStoredTheme(): SiteTheme {
	const stored = window.localStorage.getItem(STORAGE_KEY);
	return isSiteTheme(stored) ? stored : 'default';
}

type SiteThemeStore = {
	theme: SiteTheme;
	setTheme: (theme: SiteTheme) => void;
};

export const useSiteTheme = create<SiteThemeStore>()((set) => ({
	theme: readStoredTheme(),
	setTheme: (theme) => {
		applySiteTheme(theme);
		window.localStorage.setItem(STORAGE_KEY, theme);
		set({ theme });
	},
}));

/** Puts the stored theme in the document before the first render. */
export function applyStoredSiteTheme(): void {
	applySiteTheme(readStoredTheme());
}
