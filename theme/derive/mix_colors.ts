import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { TRANSPARENT_COLOR } from '#theme/derive/transparent_color.ts';

const PERCENT = 100;

/**
 * `color-mix(in oklab, first <percentage>%, second)`: premultiplied
 * interpolation, so mixing with transparent keeps the colour and scales the
 * alpha.
 */
export function mixColors(
	first: Readonly<OklabColor>,
	firstPercentage: number,
	second: Readonly<OklabColor>
): OklabColor {
	const firstWeight = firstPercentage / PERCENT;
	const secondWeight = 1 - firstWeight;
	const alpha = first.alpha * firstWeight + second.alpha * secondWeight;
	if (alpha === 0) return TRANSPARENT_COLOR;
	const blend = (firstChannel: number, secondChannel: number): number =>
		(firstChannel * first.alpha * firstWeight +
			secondChannel * second.alpha * secondWeight) /
		alpha;
	return {
		lightness: blend(first.lightness, second.lightness),
		a: blend(first.a, second.a),
		b: blend(first.b, second.b),
		alpha,
	};
}
