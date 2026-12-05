/**
 * Whether a closing surface may still move focus: nothing holds it, or what
 * holds it is inside the surface or inside an inert subtree (a dialog closing
 * along with this one). Focus anywhere else was moved there on purpose and
 * stays.
 */
export function canReclaimFocus(surface: HTMLElement | null): boolean {
	const { activeElement, body, documentElement } = document;
	if (!activeElement) return true;
	if (activeElement === body || activeElement === documentElement) return true;
	if (surface?.contains(activeElement)) return true;
	return activeElement.closest('[inert]') !== null;
}
