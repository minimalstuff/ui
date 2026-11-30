/**
 * `--un-*` variables the library's utilities read with a fallback, which
 * presetWind4 never registers. Unregistered, they inherit: a `duration-500` or
 * `rotate-45` of an app on an ancestor would restyle the library's elements.
 * Registered without inheritance and without an initial value, they keep the
 * fallback the utilities already carry.
 */
const UNREGISTERED_UN_VARIABLES = [
	'--un-duration',
	'--un-backdrop-opacity',
	'--un-rotate-x',
	'--un-rotate-y',
	'--un-rotate-z',
	'--un-skew-x',
	'--un-skew-y',
] as const;

export function buildUnRegistrations(): string {
	return UNREGISTERED_UN_VARIABLES.map(
		(name) => `@property ${name}{syntax:"*";inherits:false}`
	).join('\n');
}
