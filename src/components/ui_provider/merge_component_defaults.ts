import { mergeDefaultProps } from '#components/ui_provider/merge_default_props';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

type ComponentDefaultsRecord = Readonly<
	Record<string, Readonly<Record<string, unknown>> | undefined>
>;

function mergeSharedKeys(
	parentDefaults: ComponentDefaultsRecord,
	childDefaults: ComponentDefaultsRecord
): Record<string, Readonly<Record<string, unknown>>> {
	const mergedEntries: Record<string, Readonly<Record<string, unknown>>> = {};

	for (const componentName of Object.keys(childDefaults)) {
		const parentEntry = parentDefaults[componentName];
		const childEntry = childDefaults[componentName];
		if (parentEntry === undefined) continue;
		if (childEntry === undefined) {
			mergedEntries[componentName] = parentEntry;
			continue;
		}
		mergedEntries[componentName] = mergeDefaultProps(parentEntry, childEntry);
	}

	return mergedEntries;
}

/**
 * The defaults a nested `UIProvider` hands to its descendants: the child
 * entries merged over the parent ones, per component key, with the rule of an
 * instance (a defined child prop wins, class props concatenate parent first).
 * A component only one of them configures keeps its entry as is.
 */
export function mergeComponentDefaults(
	parentDefaults: Readonly<UIComponentDefaults>,
	childDefaults: Readonly<UIComponentDefaults>
): UIComponentDefaults {
	return Object.assign(
		{},
		parentDefaults,
		childDefaults,
		mergeSharedKeys(parentDefaults, childDefaults)
	);
}
