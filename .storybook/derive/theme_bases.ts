/** Base colours a theme could bring, resolved token name to CSS colour: not the defaults, and in sRGB. A cream surface changes what the light tints mix into. */
export const THEME_BASES: Readonly<Record<string, string>> = {
	'--ms-color-primary': 'oklch(0.58 0.15 150)',
	'--ms-color-danger': 'oklch(0.6 0.2 340)',
	'--ms-color-ink': 'oklch(0.25 0.03 60)',
	'--ms-color-border': 'oklch(0.9 0.02 90)',
	'--ms-color-surface': 'oklch(0.97 0.02 90)',
	'--ms-color-selected': 'oklch(0.55 0.18 300)',
};
