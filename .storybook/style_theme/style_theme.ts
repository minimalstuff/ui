const STYLE_THEMES = ['default', 'probe', 'warm', 'compact'] as const;

export type StyleTheme = (typeof STYLE_THEMES)[number];

export type DeriveSetting = 'on' | 'off';

export const DEFAULT_STYLE_THEME: StyleTheme = 'default';

export const DEFAULT_DERIVE_SETTING: DeriveSetting = 'on';

export function isStyleTheme(value: unknown): value is StyleTheme {
	return STYLE_THEMES.some((styleTheme) => styleTheme === value);
}

export function isDeriveSetting(value: unknown): value is DeriveSetting {
	return value === 'on' || value === 'off';
}

/** The style theme and whether derive.css loads with it, as the toolbar holds them. */
export type StyleThemeSelection = {
	readonly theme: StyleTheme;
	readonly derive: DeriveSetting;
};
