import type { OklabColor } from '#theme/derive/oklab_color.ts';

/** `foreground` laid over an opaque `backdrop`, blended in OKLab. */
export function compositeOver(
	foreground: Readonly<OklabColor>,
	backdrop: Readonly<OklabColor>
): OklabColor {
	const weight = foreground.alpha;
	const blend = (front: number, back: number): number =>
		front * weight + back * (1 - weight);
	return {
		lightness: blend(foreground.lightness, backdrop.lightness),
		a: blend(foreground.a, backdrop.a),
		b: blend(foreground.b, backdrop.b),
		alpha: 1,
	};
}
