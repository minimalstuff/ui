import type { OklabColor } from '#theme/derive/oklab_color.ts';

/** The distance between two colours in OKLab (deltaE_ok), alpha left aside. */
export function deltaEOk(
	first: Readonly<OklabColor>,
	second: Readonly<OklabColor>
): number {
	return Math.hypot(
		first.lightness - second.lightness,
		first.a - second.a,
		first.b - second.b
	);
}
