const DECIMAL_PLACES = 4;

/** A number as short CSS text: four decimals at most, no trailing zeros, never `-0`. */
export function formatNumber(value: number): string {
	const rounded = Number(value.toFixed(DECIMAL_PLACES));
	return String(Object.is(rounded, -0) ? 0 : rounded);
}
