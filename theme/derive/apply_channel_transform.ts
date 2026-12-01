import type { ChannelTransform } from '#theme/derive/derivation_types.ts';

/** What the CSS expression of the transform gives for a channel value. */
export function applyChannelTransform(
	channel: number,
	transform: Readonly<ChannelTransform>
): number {
	if (transform.constant !== undefined) return transform.constant;
	const shifted = channel * (transform.scale ?? 1) + (transform.offset ?? 0);
	const raised = Math.max(shifted, transform.minimum ?? -Infinity);
	return Math.min(raised, transform.maximum ?? Infinity);
}
