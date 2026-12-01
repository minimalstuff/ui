import { deriveColor } from '#theme/derive/derive_color.ts';
import { findColorToken } from '#theme/derive/find_color_token.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import type { ColorMode } from '#theme/token_names.ts';

/**
 * The colour of a token in a mode when the base colours are the ones
 * `readBase` returns: a base token is read, a derived one is computed from
 * its formula, through the derived tokens it reads.
 */
export function deriveTokenColor(
	tokenName: string,
	mode: ColorMode,
	readBase: (baseName: string) => OklabColor
): OklabColor {
	const token = findColorToken(tokenName);
	if (token.origin === 'base') return readBase(tokenName);
	return deriveColor(token.derivation[mode], (sourceName) =>
		deriveTokenColor(sourceName, mode, readBase)
	);
}
