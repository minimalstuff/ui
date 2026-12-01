import { findColorToken } from '#theme/derive/find_color_token.ts';
import { mixColors } from '#theme/derive/mix_colors.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { parseColor } from '#theme/derive/parse_color.ts';
import { TRANSPARENT_COLOR } from '#theme/derive/transparent_color.ts';
import { resolvePaletteColor } from '#theme/resolve_palette_color.ts';
import type { ColorMode } from '#theme/token_names.ts';
import type { PaletteColorReference } from '#theme/token_types.ts';

function readPaletteColor(
	reference: Readonly<PaletteColorReference>
): OklabColor {
	const opaque = parseColor(
		resolvePaletteColor({ palette: reference.palette, shade: reference.shade })
	);
	if (reference.alpha === undefined) return opaque;
	return mixColors(opaque, reference.alpha, TRANSPARENT_COLOR);
}

/** The colour a token has by default in a mode, aliases followed, as the browser renders it. */
export function readDefaultColor(
	tokenName: string,
	mode: ColorMode
): OklabColor {
	const token = findColorToken(tokenName);
	const reference = mode === 'light' ? token.light : token.dark;
	if ('aliasOf' in reference) return readDefaultColor(reference.aliasOf, mode);
	return readPaletteColor(reference);
}
