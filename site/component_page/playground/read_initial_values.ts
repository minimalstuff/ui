import type { AnyControl } from '#site/docs_format.ts';
import type { ComponentProp } from '#site/plugins/docs_data_types.ts';

export type PlaygroundValue = string | boolean;

export type PlaygroundValues = Readonly<Record<string, PlaygroundValue>>;

/** The value a default literal of the sources stands for: `'md'` is `md`, `false` is false. */
function readDefaultValue(
	literal: string | undefined
): PlaygroundValue | undefined {
	if (literal === undefined) return undefined;
	if (literal === 'true') return true;
	if (literal === 'false') return false;
	return literal.replace(/^'(.*)'$/, '$1');
}

export function readDefaultValues(
	props: readonly ComponentProp[]
): Partial<PlaygroundValues> {
	return Object.fromEntries(
		props.map(({ name, defaultValue }) => [
			name,
			readDefaultValue(defaultValue),
		])
	);
}

/** Where each control starts: the default of the component, or unset. */
export function readInitialValues(
	controls: readonly AnyControl[],
	defaults: Partial<PlaygroundValues>
): PlaygroundValues {
	return Object.fromEntries(
		controls.map((control) => {
			if (control.kind === 'toggle') return [control.prop, false];
			if (control.kind === 'text') return [control.prop, control.initial ?? ''];
			return [control.prop, defaults[control.prop] ?? ''];
		})
	);
}
