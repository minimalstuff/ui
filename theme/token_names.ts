export type ColorMode = 'light' | 'dark';

const COLOR_TOKEN_PREFIX = '--ms-color-';

export function colorTokenName(role: string): string {
	return `${COLOR_TOKEN_PREFIX}${role}`;
}

/** `--ms-color-primary` in light mode is read from `--ms-light-color-primary`. */
export function getModeSourceName(
	resolvedName: string,
	mode: ColorMode
): string {
	return resolvedName.replace('--ms-', `--ms-${mode}-`);
}
