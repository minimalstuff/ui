export function buildContrastLabel(issueCount: number): string {
	if (issueCount === 0) return 'Contrast passes';
	return `${issueCount} contrast issue${issueCount > 1 ? 's' : ''}`;
}
