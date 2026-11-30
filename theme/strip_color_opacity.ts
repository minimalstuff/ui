const OPACITY_COLOR_MIX_PATTERN =
	/color-mix\(in (?:srgb|oklab), (var\(--[\w-]+\)) var\(--un-[\w-]+-opacity\), transparent\)/g;

/**
 * presetWind4 renders `bg-primary` as a `color-mix` against the
 * `--un-bg-opacity` variable. Opacity modifiers are not allowed in the
 * library, so the colour is read directly from its token.
 */
export function stripColorOpacity(value: string): string {
	return value.replace(OPACITY_COLOR_MIX_PATTERN, '$1');
}
