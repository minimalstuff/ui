import type { PlaygroundValues } from '#site/component_page/playground/read_initial_values.ts';
import type { AnyControl } from '#site/docs_format.ts';

/** The props a toggle that is on forbids. */
export function listDisabledProps(
	controls: readonly AnyControl[],
	values: PlaygroundValues
): ReadonlySet<string> {
	return new Set(
		controls.flatMap((control) =>
			control.kind === 'toggle' && values[control.prop] === true
				? (control.disables ?? [])
				: []
		)
	);
}

/** The values the component receives: unset and forbidden props are left out. */
export function buildRenderProps(
	controls: readonly AnyControl[],
	values: PlaygroundValues
): PlaygroundValues {
	const disabledProps = listDisabledProps(controls, values);
	return Object.fromEntries(
		Object.entries(values).filter(
			([name, value]) =>
				value !== '' && value !== false && !disabledProps.has(name)
		)
	);
}
