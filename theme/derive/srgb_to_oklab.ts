import type { OklabColor } from '#theme/derive/oklab_color.ts';

const CHANNEL_MAXIMUM = 255;
const LINEAR_THRESHOLD = 0.04045;

function toLinear(channel: number): number {
	const unit = channel / CHANNEL_MAXIMUM;
	return unit <= LINEAR_THRESHOLD
		? unit / 12.92
		: ((unit + 0.055) / 1.055) ** 2.4;
}

/** An sRGB colour, channels from 0 to 255, as OKLab. */
export function srgbToOklab(
	red: number,
	green: number,
	blue: number
): OklabColor {
	const [r, g, b] = [toLinear(red), toLinear(green), toLinear(blue)];
	const long = Math.cbrt(
		0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
	);
	const medium = Math.cbrt(
		0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
	);
	const short = Math.cbrt(
		0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
	);
	return {
		lightness:
			0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short,
		a: 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short,
		b: 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short,
		alpha: 1,
	};
}
