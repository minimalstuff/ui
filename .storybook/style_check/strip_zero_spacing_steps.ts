const ZERO_SPACING_STEP = /calc\(\s*var\(--ms-spacing\)\s*\*\s*0\s*\)/g;

/**
 * `calc(var(--ms-spacing) * 0)` is the `0` of the utilities that count in
 * spacing steps (`ms-p-0`, `ms-min-w-0`): the density cannot change it, so it
 * is an admitted constant like the bare `0`.
 */
export function stripZeroSpacingSteps(value: string): string {
	return value.replace(ZERO_SPACING_STEP, '0');
}
