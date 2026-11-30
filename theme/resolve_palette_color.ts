import { colors } from '@unocss/preset-wind4/colors';

import type { PaletteColorReference } from '#theme/token_types.ts';
import { UnknownPaletteColorError } from '#theme/unknown_palette_color_error.ts';

function flattenPalette(): ReadonlyMap<string, string> {
	const flatPalette = new Map<string, string>();
	for (const [paletteName, entry] of Object.entries(colors)) {
		if (typeof entry === 'string') {
			flatPalette.set(paletteName, entry);
			continue;
		}
		for (const [shadeKey, literal] of Object.entries(entry)) {
			flatPalette.set(`${paletteName}-${shadeKey}`, literal);
		}
	}
	return flatPalette;
}

const FLAT_PALETTE = flattenPalette();

/**
 * The CSS value of a palette reference. A translucent reference resolves to
 * `color-mix(in oklab, <literal> N%, transparent)`, which is how presetWind4
 * renders an opacity modifier today.
 */
export function resolvePaletteColor(
	reference: Readonly<PaletteColorReference>
): string {
	const colorKey =
		reference.shade === undefined
			? reference.palette
			: `${reference.palette}-${reference.shade}`;
	const literal = FLAT_PALETTE.get(colorKey);
	if (literal === undefined) throw new UnknownPaletteColorError(colorKey);
	if (reference.alpha === undefined) return literal;
	return `color-mix(in oklab, ${literal} ${reference.alpha}%, transparent)`;
}
