type FocusCandidate = () => HTMLElement | null | undefined;

function focusIfPossible(element: HTMLElement | null | undefined): boolean {
	if (!element?.isConnected) return false;
	if (element === document.body || element === document.documentElement) {
		return false;
	}
	element.focus({ preventScroll: true });
	return document.activeElement === element;
}

/**
 * Focuses the first candidate that is connected and actually accepts focus
 * (a non-focusable element or one inside an inert region does not), trying
 * them in order. Candidates are thunks so later ones are only evaluated when
 * the earlier ones failed.
 */
export function focusFirstAvailable(
	candidates: readonly FocusCandidate[]
): boolean {
	return candidates.some((getCandidate) => focusIfPossible(getCandidate()));
}
