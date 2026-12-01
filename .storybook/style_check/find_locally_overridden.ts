import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';
import { buildDeclarationKey } from '#storybook/style_check/read_declaration_values.ts';

const MS_TOKEN_READ = /var\(\s*(--ms-[\w-]+)/g;

/**
 * The declarations whose element sets, itself or through an ancestor below
 * the root, a token the declaration reads: the element holds another value
 * than the root does, so a theme on the root cannot reach it. That is the
 * local scope of the spec (an instance sets `--ms-sheet-height`), not a
 * hard-coded value.
 */
export function findLocallyOverridden(
	elements: ReadonlyMap<number, Element>,
	declarations: readonly LibraryDeclaration[]
): Set<string> {
	const rootStyle = getComputedStyle(document.documentElement);
	const keys = new Set<string>();
	for (const declaration of declarations) {
		const element = elements.get(declaration.elementId);
		if (!element?.isConnected) continue;
		const elementStyle = getComputedStyle(element);
		const names = Array.from(
			declaration.value.matchAll(MS_TOKEN_READ),
			([, name]) => name
		);
		const isOverridden = names.some(
			(name) =>
				elementStyle.getPropertyValue(name).trim() !==
				rootStyle.getPropertyValue(name).trim()
		);
		if (isOverridden) keys.add(buildDeclarationKey(declaration));
	}
	return keys;
}
