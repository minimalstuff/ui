import type { OklabColor } from '#theme/derive/oklab_color.ts';
import type { OklchColor } from '#theme/derive/oklch_color.ts';

const DEGREES_TO_RADIANS = Math.PI / 180;

export function fromOklch(color: Readonly<OklchColor>): OklabColor {
	const hue = color.hue * DEGREES_TO_RADIANS;
	return {
		lightness: color.lightness,
		a: color.chroma * Math.cos(hue),
		b: color.chroma * Math.sin(hue),
		alpha: color.alpha,
	};
}
