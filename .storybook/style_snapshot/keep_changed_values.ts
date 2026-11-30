import type {
	DocumentStyles,
	ElementStyles,
	StyleTarget,
	StyleValues,
} from '#node-scripts/style_snapshot_types.ts';

function keepChangedProperties(
	values: StyleValues,
	baseValues: StyleValues | undefined
): StyleValues {
	return Object.fromEntries(
		Object.entries(values).filter(
			([property, value]) => value !== baseValues?.[property]
		)
	);
}

function keepChangedTargets(
	element: ElementStyles,
	baseElement: ElementStyles | undefined
): ElementStyles {
	const changedTargets = Object.entries(element)
		.map(([target, values]) => {
			const baseValues = baseElement?.[target as StyleTarget];
			return [target, keepChangedProperties(values, baseValues)] as const;
		})
		.filter(([, changedValues]) => Object.keys(changedValues).length > 0);
	return Object.fromEntries(changedTargets);
}

/** Keeps only the properties of `stateStyles` that differ from the `baseStyles` capture. */
export function keepChangedValues(
	stateStyles: DocumentStyles,
	baseStyles: DocumentStyles
): DocumentStyles {
	const changedElements = Object.entries(stateStyles)
		.map(
			([elementPath, element]) =>
				[
					elementPath,
					keepChangedTargets(element, baseStyles[elementPath]),
				] as const
		)
		.filter(([, changedElement]) => Object.keys(changedElement).length > 0);
	return Object.fromEntries(changedElements);
}
