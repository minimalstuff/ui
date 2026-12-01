import type { OklabColor } from '#theme/derive/oklab_color.ts';

export type LinearSrgb = readonly [red: number, green: number, blue: number];

/** The linear sRGB channels of a colour, left unclamped so a caller can tell a colour outside the gamut. */
export function oklabToLinearSrgb(color: Readonly<OklabColor>): LinearSrgb {
	const long =
		(color.lightness + 0.3963377774 * color.a + 0.2158037573 * color.b) ** 3;
	const medium =
		(color.lightness - 0.1055613458 * color.a - 0.0638541728 * color.b) ** 3;
	const short =
		(color.lightness - 0.0894841775 * color.a - 1.291485548 * color.b) ** 3;
	return [
		4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
		-1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
		-0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
	];
}
