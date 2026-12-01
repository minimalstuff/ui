import { applyChannelTransform } from '#theme/derive/apply_channel_transform.ts';
import type {
	AdjustedColor,
	Derivation,
} from '#theme/derive/derivation_types.ts';
import { fromOklch } from '#theme/derive/from_oklch.ts';
import { mixColors } from '#theme/derive/mix_colors.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { shiftHue } from '#theme/derive/shift_hue.ts';
import { toOklch } from '#theme/derive/to_oklch.ts';
import { TRANSPARENT_COLOR } from '#theme/derive/transparent_color.ts';

function adjustColor(
	adjusted: Readonly<AdjustedColor>,
	source: Readonly<OklabColor>,
	alpha: number | undefined
): OklabColor {
	const origin = toOklch(source);
	const lightness = applyChannelTransform(
		origin.lightness,
		adjusted.lightness,
		origin.hue
	);
	return fromOklch({
		lightness: Math.min(Math.max(lightness, 0), 1),
		chroma: Math.max(applyChannelTransform(origin.chroma, adjusted.chroma), 0),
		hue: shiftHue(origin.hue, adjusted.hueShift),
		alpha: alpha ?? origin.alpha,
	});
}

/**
 * What a browser computes for a derivation, given the colour of every token
 * it reads: the tooling twin of the CSS that `render_derivation.ts` writes.
 */
export function deriveColor(
	derivation: Readonly<Derivation>,
	readToken: (tokenName: string) => OklabColor
): OklabColor {
	const source = readToken(derivation.source);
	switch (derivation.kind) {
		case 'alias':
			return source;
		case 'relative':
			return adjustColor(derivation, source, derivation.alpha);
		case 'mix': {
			const into =
				derivation.into === 'transparent'
					? TRANSPARENT_COLOR
					: readToken(derivation.into);
			const mixed =
				derivation.adjust === undefined
					? source
					: adjustColor(derivation.adjust, source, undefined);
			return mixColors(mixed, derivation.amount, into);
		}
	}
}
