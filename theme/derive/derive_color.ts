import { applyChannelTransform } from '#theme/derive/apply_channel_transform.ts';
import type {
	Derivation,
	RelativeDerivation,
} from '#theme/derive/derivation_types.ts';
import { fromOklch } from '#theme/derive/from_oklch.ts';
import { mixColors } from '#theme/derive/mix_colors.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { toOklch } from '#theme/derive/to_oklch.ts';
import { TRANSPARENT_COLOR } from '#theme/derive/transparent_color.ts';

const FULL_TURN_DEGREES = 360;

function deriveRelative(
	derivation: Readonly<RelativeDerivation>,
	source: Readonly<OklabColor>
): OklabColor {
	const origin = toOklch(source);
	const lightness = applyChannelTransform(
		origin.lightness,
		derivation.lightness
	);
	return fromOklch({
		lightness: Math.min(Math.max(lightness, 0), 1),
		chroma: Math.max(
			applyChannelTransform(origin.chroma, derivation.chroma),
			0
		),
		hue:
			(origin.hue + (derivation.hueOffset ?? 0) + FULL_TURN_DEGREES) %
			FULL_TURN_DEGREES,
		alpha: derivation.alpha ?? origin.alpha,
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
			return deriveRelative(derivation, source);
		case 'mix': {
			const into =
				derivation.into === 'transparent'
					? TRANSPARENT_COLOR
					: readToken(derivation.into);
			return mixColors(source, derivation.amount, into);
		}
	}
}
