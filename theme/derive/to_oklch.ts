import type { OklabColor } from '#theme/derive/oklab_color.ts';
import type { OklchColor } from '#theme/derive/oklch_color.ts';

const RADIANS_TO_DEGREES = 180 / Math.PI;
const FULL_TURN_DEGREES = 360;
/** Chroma below which the hue is powerless: a grey has none, and CSS reads the missing hue as 0. */
const POWERLESS_CHROMA = 0.0004;

export function toOklch(color: Readonly<OklabColor>): OklchColor {
	const chroma = Math.hypot(color.a, color.b);
	const rawHue = Math.atan2(color.b, color.a) * RADIANS_TO_DEGREES;
	return {
		lightness: color.lightness,
		chroma,
		hue:
			chroma < POWERLESS_CHROMA
				? 0
				: (rawHue + FULL_TURN_DEGREES) % FULL_TURN_DEGREES,
		alpha: color.alpha,
	};
}
