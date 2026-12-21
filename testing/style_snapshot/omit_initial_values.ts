import type {
	DocumentStyles,
	ElementStyles,
	StyleValues,
} from '#node-scripts/style_snapshot_types.ts';

function omitInitialFromValues(
	values: StyleValues,
	initialValues: StyleValues
): StyleValues {
	return Object.fromEntries(
		Object.entries(values).filter(
			([property, value]) => value !== initialValues[property]
		)
	);
}

function omitInitialFromElement(
	element: ElementStyles,
	initialValues: StyleValues
): ElementStyles {
	return Object.fromEntries(
		Object.entries(element).map(([target, values]) => [
			target,
			omitInitialFromValues(values, initialValues),
		])
	);
}

/** Drops every property whose value equals the CSS initial value, to keep snapshots small. */
export function omitInitialValues(
	documentStyles: DocumentStyles,
	initialValues: StyleValues
): DocumentStyles {
	return Object.fromEntries(
		Object.entries(documentStyles).map(([elementPath, element]) => [
			elementPath,
			omitInitialFromElement(element, initialValues),
		])
	);
}
