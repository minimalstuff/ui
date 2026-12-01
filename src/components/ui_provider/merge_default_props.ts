import clsx from 'clsx';

import { isClassPropName } from '#components/ui_provider/class_prop_name';

type PropRecord = Readonly<Record<string, unknown>>;

function collectCorrections(
	defaults: PropRecord,
	overrides: object
): Record<string, unknown> {
	const corrections: Record<string, unknown> = {};

	for (const [propName, defaultValue] of Object.entries(defaults)) {
		if (defaultValue === undefined) continue;
		const overrideValue: unknown = Reflect.get(overrides, propName);
		if (overrideValue === undefined) {
			corrections[propName] = defaultValue;
			continue;
		}
		if (isClassPropName(propName)) {
			corrections[propName] = clsx(defaultValue, overrideValue);
		}
	}

	return corrections;
}

/**
 * Merges `overrides` over `defaults`: a defined override wins, `undefined`
 * never does, and class props (`className`, `*ClassName`) are concatenated,
 * defaults first. The result is a new object; neither argument is mutated.
 * Keys that only the defaults hold are kept, so the result can hold more keys
 * than `TProps` declares.
 */
export function mergeDefaultProps<TProps extends object>(
	defaults: Readonly<Record<string, unknown>>,
	overrides: Readonly<TProps>
): TProps {
	return Object.assign(
		{},
		defaults,
		overrides,
		collectCorrections(defaults, overrides)
	);
}
