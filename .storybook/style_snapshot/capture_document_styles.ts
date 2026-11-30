import type {
	DocumentStyles,
	ElementStyles,
	StyleTarget,
	StyleValues,
} from '#node-scripts/style_snapshot_types.ts';
import { computeElementPath } from '#storybook/style_snapshot/compute_element_path.ts';
import { CAPTURED_PROPERTIES } from '#storybook/style_snapshot/style_snapshot_properties.ts';

const PLACEHOLDER_TAG_NAMES = new Set(['INPUT', 'TEXTAREA']);
const EMPTY_CONTENT_VALUES = new Set(['none', 'normal']);
const GENERATED_CONTENT_TARGETS = ['::before', '::after'] as const;

export function readStyleValues(style: CSSStyleDeclaration): StyleValues {
	return Object.fromEntries(
		CAPTURED_PROPERTIES.map((property) => [
			property,
			style.getPropertyValue(property),
		])
	);
}

function capturePseudoElement(
	element: Element,
	target: Exclude<StyleTarget, 'self'>
): StyleValues {
	return readStyleValues(getComputedStyle(element, target));
}

function hasGeneratedContent(
	element: Element,
	target: (typeof GENERATED_CONTENT_TARGETS)[number]
): boolean {
	const content = getComputedStyle(element, target).content;
	return !EMPTY_CONTENT_VALUES.has(content);
}

function hasPlaceholder(element: Element): boolean {
	return (
		PLACEHOLDER_TAG_NAMES.has(element.tagName) &&
		element.hasAttribute('placeholder')
	);
}

function captureElement(element: Element): ElementStyles {
	const pseudoElementStyles: Partial<Record<StyleTarget, StyleValues>> = {};
	for (const target of GENERATED_CONTENT_TARGETS) {
		if (!hasGeneratedContent(element, target)) continue;
		pseudoElementStyles[target] = capturePseudoElement(element, target);
	}
	if (hasPlaceholder(element)) {
		pseudoElementStyles['::placeholder'] = capturePseudoElement(
			element,
			'::placeholder'
		);
	}
	return {
		self: readStyleValues(getComputedStyle(element)),
		...pseudoElementStyles,
	};
}

function listRenderedElements(element: Element): Element[] {
	if (getComputedStyle(element).display === 'none') return [element];
	return [
		element,
		...Array.from(element.children).flatMap(listRenderedElements),
	];
}

/**
 * `body` and every element under it, keyed by DOM path, with all captured
 * properties. A `display: none` element is captured but not its descendants:
 * they render nothing and would only bloat the snapshot.
 */
export function captureDocumentStyles(): DocumentStyles {
	return Object.fromEntries(
		listRenderedElements(document.body).map((element) => [
			computeElementPath(element),
			captureElement(element),
		])
	);
}
