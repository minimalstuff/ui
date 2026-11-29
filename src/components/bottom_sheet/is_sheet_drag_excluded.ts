const NO_DRAG_SELECTOR =
	'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="slider"], [data-sheet-no-drag], [data-sheet-handle]';

function hasScrolledAncestor(
	target: Element,
	boundaries: readonly Element[]
): boolean {
	let current: Element | null = target;
	while (current !== null && !boundaries.includes(current)) {
		if (current.scrollTop > 0) return true;
		current = current.parentElement;
	}
	return false;
}

/**
 * @internal whether a touch that starts on `target` must stay out of the
 * sheet's content drag: form fields and sliders, an element opting out with
 * `data-sheet-no-drag`, the handle (it has its own drag), and anything inside
 * a nested scroller that is not at its top. The scroller check stops at the
 * `boundaries` (the sheet's body, whose position the caller checks itself,
 * and the dialog).
 */
export function isSheetDragExcluded(
	target: EventTarget | null,
	boundaries: readonly Element[]
): boolean {
	if (!(target instanceof Element)) return true;
	if (target.closest(NO_DRAG_SELECTOR) !== null) return true;
	return hasScrolledAncestor(target, boundaries);
}
