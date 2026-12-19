/** `null` when a colour of the theme cannot be read, so nothing was measured. */
export function buildContrastLabel(issueCount: number | null): string {
	if (issueCount === null) return 'Contrast not checked';
	if (issueCount === 0) return 'Contrast passes';
	return `${issueCount} contrast issue${issueCount > 1 ? 's' : ''}`;
}
