import { useEffect } from 'react';

const TRAILING_PUNCTUATION = /[\p{P}\s]+$/u;

/** Whether `accessibleLabel` starts with the visible `label` (case-insensitive, trailing punctuation of `label` ignored), so voice-control users can say what they see (WCAG 2.5.3). */
export function startsWithVisibleLabel(
	label: string,
	accessibleLabel: string
): boolean {
	const visibleLabel = label
		.trim()
		.replace(TRAILING_PUNCTUATION, '')
		.toLowerCase();
	return accessibleLabel.trim().toLowerCase().startsWith(visibleLabel);
}

/** Development only: warns once per mount when `accessibleLabel` does not start with the visible `label`. */
export function useWarnAccessibleLabel(
	label: string,
	accessibleLabel: string | undefined
): void {
	useEffect(() => {
		if (process.env.NODE_ENV === 'production') return;
		if (accessibleLabel === undefined) return;
		if (startsWithVisibleLabel(label, accessibleLabel)) return;
		console.warn(
			`accessibleLabel "${accessibleLabel}" should start with the visible label "${label}" so voice-control users can say what they see (WCAG 2.5.3).`
		);
	}, [label, accessibleLabel]);
}
