import { CHECK_ID_ATTRIBUTE } from '#node-scripts/style_check_types.ts';

/** Removes the `data-ms-check-id` attributes `tagLibraryElements` put on the elements. */
export function untagLibraryElements(
	elements: ReadonlyMap<number, Element>
): void {
	for (const element of elements.values()) {
		element.removeAttribute(CHECK_ID_ATTRIBUTE);
	}
}
