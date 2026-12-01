import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

type PropRecord = Readonly<Record<string, unknown>>;
type ComponentDefaultsRecord = Readonly<Record<string, PropRecord | undefined>>;

function arePropsEqual(
	previousProps: PropRecord,
	nextProps: PropRecord
): boolean {
	const previousNames = Object.keys(previousProps);
	if (previousNames.length !== Object.keys(nextProps).length) return false;

	return previousNames.every(
		(propName) =>
			propName in nextProps &&
			Object.is(previousProps[propName], nextProps[propName])
	);
}

/**
 * Compares two `components` objects two levels deep: the same component keys,
 * and for each one the same props by identity. That is the depth at which an
 * inline `components={{ Button: { size: 'sm' } }}` is stable across renders
 * (the outer object and each entry are new every time, the values are
 * primitives). The cost is one pass over the configured props, paid when the
 * provider itself renders, never by the components below it.
 */
export function areComponentDefaultsEqual(
	previousDefaults: Readonly<UIComponentDefaults> | undefined,
	nextDefaults: Readonly<UIComponentDefaults> | undefined
): boolean {
	if (previousDefaults === nextDefaults) return true;
	if (previousDefaults === undefined || nextDefaults === undefined) {
		return false;
	}

	const previousEntries: ComponentDefaultsRecord = previousDefaults;
	const nextEntries: ComponentDefaultsRecord = nextDefaults;
	const previousNames = Object.keys(previousEntries);
	if (previousNames.length !== Object.keys(nextEntries).length) return false;

	return previousNames.every((componentName) => {
		const previousProps = previousEntries[componentName];
		const nextProps = nextEntries[componentName];
		if (previousProps === undefined || nextProps === undefined) {
			return previousProps === nextProps;
		}
		return arePropsEqual(previousProps, nextProps);
	});
}
