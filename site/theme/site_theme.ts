export const SITE_THEMES = ['default', 'warm', 'compact'] as const;

export type SiteTheme = (typeof SITE_THEMES)[number];

export function isSiteTheme(value: unknown): value is SiteTheme {
	return SITE_THEMES.some((theme) => theme === value);
}
