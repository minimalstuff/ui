import type {
	AliasColorReference,
	PaletteColorReference,
} from '#theme/token_types.ts';

/** A palette shade (`blue`, 600), optionally at a percentage of itself over transparent. */
export function shade(
	palette: string,
	shadeNumber: number,
	alpha?: number
): PaletteColorReference {
	return { palette, shade: shadeNumber, alpha };
}

/** A palette entry without shades, such as `white` or `black`. */
export function plain(palette: string, alpha?: number): PaletteColorReference {
	return { palette, alpha };
}

/** A token whose source is the source of another colour token. */
export function aliasOf(tokenName: string): AliasColorReference {
	return { aliasOf: tokenName };
}
