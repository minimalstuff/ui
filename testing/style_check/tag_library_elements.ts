import { CHECK_ID_ATTRIBUTE } from '#node-scripts/style_check_types.ts';

const LIBRARY_CLASS_MARKER = 'ms-';
const SLOT_ATTRIBUTE = 'data-ms-slot';

function isStyledByLibrary(element: Element): boolean {
	if (element.hasAttribute(SLOT_ATTRIBUTE)) return true;
	return (element.getAttribute('class') ?? '').includes(LIBRARY_CLASS_MARKER);
}

/**
 * Gives every element under `body` that can match a rule of the library a
 * numeric `data-ms-check-id`, so the browser side can find it again. Every
 * class of the library has `ms-` in its name (spec 9.1 enforces it), so an
 * element without it matches no rule that the contract covers.
 */
export function tagLibraryElements(): ReadonlyMap<number, Element> {
	const elements = new Map<number, Element>();
	for (const element of document.body.querySelectorAll('*')) {
		if (!isStyledByLibrary(element)) continue;
		const elementId = elements.size;
		element.setAttribute(CHECK_ID_ATTRIBUTE, String(elementId));
		elements.set(elementId, element);
	}
	return elements;
}
