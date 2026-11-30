function describeElementPosition(element: Element, parent: Element): string {
	const childNumber = Array.from(parent.children).indexOf(element) + 1;
	return `${element.tagName.toLowerCase()}:nth-child(${childNumber})`;
}

/** Stable DOM path from `body` to the element: tag plus `:nth-child` index per level. */
export function computeElementPath(element: Element): string {
	if (element === document.body) return 'body';
	const parentElement = element.parentElement;
	if (!parentElement) return element.tagName.toLowerCase();
	return `${computeElementPath(parentElement)} > ${describeElementPosition(element, parentElement)}`;
}
