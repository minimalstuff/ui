import type { ChannelTransform } from '#theme/derive/derivation_types.ts';
import { fadeWeight } from '#theme/derive/fade_weight.ts';

/** What the CSS expression of the transform gives for a channel value. */
export function applyChannelTransform(
	channel: number,
	transform: Readonly<ChannelTransform>,
	hue = 0
): number {
	if (transform.constant !== undefined) return transform.constant;
	const shifted = channel * (transform.scale ?? 1) + (transform.offset ?? 0);
	const raised = Math.max(shifted, transform.minimum ?? -Infinity);
	const fading = transform.fadingMaximum;
	const fadingMaximum =
		fading === undefined
			? Infinity
			: fading.low +
				(fading.high - fading.low) *
					fadeWeight(hue, fading.center, fading.width);
	return Math.min(raised, transform.maximum ?? Infinity, fadingMaximum);
}
