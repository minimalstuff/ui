import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';
import { isDressingDeclaration } from '#storybook/style_check/is_dressing_declaration.ts';
import { isSlotException } from '#storybook/style_check/style_check_exceptions.ts';

const SLOT_ATTRIBUTE = 'data-ms-slot';

function describeElement(element: Element | undefined): string {
	if (!element) return '(removed)';
	return `<${element.localName} class="${element.getAttribute('class') ?? ''}">`;
}

/**
 * The elements that receive a style of the contract and carry no
 * `data-ms-slot` (spec 9.4), one line per declaration.
 */
export function findSlotFailures(
	elements: ReadonlyMap<number, Element>,
	declarations: readonly LibraryDeclaration[]
): string[] {
	const failures: string[] = [];
	for (const declaration of declarations) {
		if (!isDressingDeclaration(declaration.property, declaration.value))
			continue;
		const element = elements.get(declaration.elementId);
		if (!element?.isConnected || element.hasAttribute(SLOT_ATTRIBUTE)) continue;
		if (isSlotException(declaration.selector)) continue;
		failures.push(
			`no slot: ${describeElement(element)} receives ${declaration.selector} { ${declaration.property}: ${declaration.value} }`
		);
	}
	return failures;
}
