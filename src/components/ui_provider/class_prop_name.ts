/**
 * The props that hold a class string: `className` and every prop whose name
 * ends in `ClassName` (`panelClassName`, `tabListClassName`...). `UIProvider`
 * defaults concatenate them (parent provider, child provider, then the
 * instance) instead of replacing them. Every other prop is replaced.
 */
export type ClassPropName = 'className' | `${string}ClassName`;

const CLASS_PROP_SUFFIX = 'ClassName';

export function isClassPropName(propName: string): propName is ClassPropName {
	return propName === 'className' || propName.endsWith(CLASS_PROP_SUFFIX);
}
