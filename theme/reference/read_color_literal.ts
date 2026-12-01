import { resolvePaletteColor } from '#theme/resolve_palette_color.ts';
import type { ColorMode } from '#theme/token_names.ts';
import type { ColorToken } from '#theme/token_types.ts';

/**
 * The CSS value a colour token has by default in a mode, written as the
 * stylesheet writes it: an alias of another token is followed down to the
 * palette literal.
 */
export function readColorLiteral(
	token: Readonly<ColorToken>,
	mode: ColorMode,
	colorTokens: readonly ColorToken[]
): string {
	const reference = mode === 'light' ? token.light : token.dark;
	if (!('aliasOf' in reference)) return resolvePaletteColor(reference);
	const target = colorTokens.find(({ name }) => name === reference.aliasOf);
	if (target === undefined) return `var(${reference.aliasOf})`;
	return readColorLiteral(target, mode, colorTokens);
}
