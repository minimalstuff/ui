/**
 * The exported visual components that have no state manifest, and the
 * manifests of a component that is not exported (a renamed or removed one).
 * A component is visual unless the caller lists it among the exclusions.
 */
export function findComponentsWithoutManifest(
	exportNames: readonly string[],
	excludedNames: ReadonlySet<string>,
	manifestComponents: readonly string[]
): { missing: string[]; orphans: string[] } {
	const visualComponents = exportNames.filter(
		(name) => /^[A-Z][a-z]/.test(name) && !excludedNames.has(name)
	);
	return {
		missing: visualComponents.filter(
			(name) => !manifestComponents.includes(name)
		),
		orphans: manifestComponents.filter(
			(name) => !visualComponents.includes(name)
		),
	};
}
