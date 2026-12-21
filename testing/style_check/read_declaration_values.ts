import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';

export function buildDeclarationKey(
	declaration: Readonly<
		Pick<LibraryDeclaration, 'elementId' | 'target' | 'property'>
	>
): string {
	return `${declaration.elementId}|${declaration.target}|${declaration.property}`;
}

/** The computed value of each declaration's property, on the element or the pseudo-element it applies to; an element removed since it was tagged reads as `undefined`. */
export function readDeclarationValues(
	elements: ReadonlyMap<number, Element>,
	declarations: readonly LibraryDeclaration[]
): Map<string, string | undefined> {
	const values = new Map<string, string | undefined>();
	for (const declaration of declarations) {
		const element = elements.get(declaration.elementId);
		const isRendered = element?.isConnected === true;
		const pseudoElement =
			declaration.target === 'self' ? null : declaration.target;
		const style = isRendered
			? getComputedStyle(element, pseudoElement)
			: undefined;
		values.set(
			buildDeclarationKey(declaration),
			style &&
				declaration.longhands
					.map((longhand) => style.getPropertyValue(longhand))
					.join(' | ')
		);
	}
	return values;
}
