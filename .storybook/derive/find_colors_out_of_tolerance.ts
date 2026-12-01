import { measureSeenDistance } from '#storybook/derive/measure_seen_distance.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';

/** The distance below which two colours are the same colour for these checks (deltaE_ok), the 0.02 of the derive contract. */
const SAME_COLOR_TOLERANCE = 0.02;

type ColorsByName = Readonly<Record<string, OklabColor>>;

/** The tokens, as `name distance`, whose colours in `actual` and `expected` are further apart than the tolerance. */
export function findColorsOutOfTolerance(
	actual: ColorsByName,
	expected: ColorsByName,
	tokenNames: readonly string[],
	backdrop: Readonly<OklabColor>,
	tolerances: Readonly<Record<string, number>> = {}
): readonly string[] {
	return tokenNames.flatMap((name) => {
		const distance = measureSeenDistance(
			actual[name],
			expected[name],
			backdrop
		);
		return distance > (tolerances[name] ?? SAME_COLOR_TOLERANCE)
			? [`${name} ${distance.toFixed(4)}`]
			: [];
	});
}
