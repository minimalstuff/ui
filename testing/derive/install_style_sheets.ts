export const DERIVE_CHECK_STYLE_ATTRIBUTE = 'data-ms-derive-check';

/** Appends each stylesheet text to the document head, in the order given: the order of the cascade. */
export function installStyleSheets(sheets: readonly string[]): void {
	for (const sheet of sheets) {
		const element = document.createElement('style');
		element.setAttribute(DERIVE_CHECK_STYLE_ATTRIBUTE, '');
		element.textContent = sheet;
		document.head.append(element);
	}
}
