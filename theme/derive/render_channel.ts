import type { ChannelTransform } from '#theme/derive/derivation_types.ts';
import { formatNumber } from '#theme/derive/format_number.ts';

function renderLinearExpression(
	channelKeyword: string,
	transform: Readonly<ChannelTransform>
): string {
	const { scale, offset } = transform;
	const scaled =
		scale === undefined || scale === 1
			? channelKeyword
			: `${channelKeyword} * ${formatNumber(scale)}`;
	if (offset === undefined || offset === 0) return scaled;
	const sign = offset < 0 ? '-' : '+';
	return `${scaled} ${sign} ${formatNumber(Math.abs(offset))}`;
}

/**
 * The CSS of one channel of a relative colour: the keyword (`l`, `c`) when
 * untouched, `calc()` when scaled or shifted, and `max()` and `min()` around
 * it when held between bounds.
 */
export function renderChannel(
	channelKeyword: string,
	transform: Readonly<ChannelTransform>
): string {
	if (transform.constant !== undefined) {
		return formatNumber(transform.constant);
	}
	const linear = renderLinearExpression(channelKeyword, transform);
	const { minimum, maximum, fadingMaximum } = transform;
	if (fadingMaximum !== undefined) {
		const { high, low, center, width } = fadingMaximum;
		const weight = `max(0, 1 - max(h - ${formatNumber(center)}, ${formatNumber(center)} - h) / ${formatNumber(width)})`;
		return `min(${linear}, calc(${formatNumber(low)} + ${formatNumber(high - low)} * ${weight}))`;
	}
	if (minimum === undefined && maximum === undefined) {
		return linear === channelKeyword ? linear : `calc(${linear})`;
	}
	const raised =
		minimum === undefined ? linear : `max(${linear}, ${formatNumber(minimum)})`;
	return maximum === undefined
		? raised
		: `min(${raised}, ${formatNumber(maximum)})`;
}
