import {
	DEFAULT_DERIVE_SETTING,
	DEFAULT_STYLE_THEME,
	isDeriveSetting,
	isStyleTheme,
	type DeriveSetting,
	type StyleTheme,
} from '#storybook/style_theme/style_theme.ts';

const STYLE_THEME_STORAGE_KEY = 'sb-style-theme';
const DERIVE_SETTING_STORAGE_KEY = 'sb-style-derive';

function readStored(key: string): string | null {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStored(key: string, value: string): void {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		return;
	}
}

export function getStoredStyleTheme(): StyleTheme {
	const stored = readStored(STYLE_THEME_STORAGE_KEY);
	return isStyleTheme(stored) ? stored : DEFAULT_STYLE_THEME;
}

export function getStoredDeriveSetting(): DeriveSetting {
	const stored = readStored(DERIVE_SETTING_STORAGE_KEY);
	return isDeriveSetting(stored) ? stored : DEFAULT_DERIVE_SETTING;
}

export function storeStyleTheme(styleTheme: StyleTheme): void {
	writeStored(STYLE_THEME_STORAGE_KEY, styleTheme);
}

export function storeDeriveSetting(setting: DeriveSetting): void {
	writeStored(DERIVE_SETTING_STORAGE_KEY, setting);
}
