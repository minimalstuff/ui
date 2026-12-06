const DERIVED_SUFFIX = /-(ink|muted|subtle)$/;

/** The base colour to edit to move a contrast foreground: `primary-ink` and `ink-muted` come from `primary` and `ink`. */
export function findEditableRole(foreground: string): string {
	return foreground.replace(DERIVED_SUFFIX, '');
}
