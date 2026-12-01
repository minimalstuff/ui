import { fromOklch } from '#theme/derive/from_oklch.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { oklabToLinearSrgb } from '#theme/derive/oklab_to_linear_srgb.ts';

const LIGHTNESSES = [0.45, 0.55, 0.65, 0.75, 0.85] as const;
const CHROMAS = [0.05, 0.15, 0.25] as const;
const HUE_STEP_DEGREES = 10;
const FULL_TURN_DEGREES = 360;
const GAMUT_MARGIN = 0.001;
const BISECTION_STEPS = 24;

function isInGamut(lightness: number, chroma: number, hue: number): boolean {
	return oklabToLinearSrgb(
		fromOklch({ lightness, chroma, hue, alpha: 1 })
	).every((channel) => channel >= -GAMUT_MARGIN && channel <= 1 + GAMUT_MARGIN);
}

/** The largest chroma, up to `chroma`, that stays inside sRGB at this lightness and hue. */
function fitChromaToGamut(
	lightness: number,
	chroma: number,
	hue: number
): number {
	if (isInGamut(lightness, chroma, hue)) return chroma;
	let inside = 0;
	let outside = chroma;
	for (let step = 0; step < BISECTION_STEPS; step++) {
		const middle = (inside + outside) / 2;
		if (isInGamut(lightness, middle, hue)) inside = middle;
		else outside = middle;
	}
	return inside;
}

/**
 * Brand colours a theme could bring: lightness 0.45 to 0.85, chroma 0.05 to
 * 0.25 (reduced to what sRGB holds at that lightness and hue), thirty-six hues
 * around the wheel.
 */
export function buildRealisticBases(): readonly OklabColor[] {
	const hues = Array.from(
		{ length: FULL_TURN_DEGREES / HUE_STEP_DEGREES },
		(_, index) => index * HUE_STEP_DEGREES
	);
	return LIGHTNESSES.flatMap((lightness) =>
		CHROMAS.flatMap((chroma) =>
			hues.map((hue) =>
				fromOklch({
					lightness,
					chroma: fitChromaToGamut(lightness, chroma, hue),
					hue,
					alpha: 1,
				})
			)
		)
	);
}
