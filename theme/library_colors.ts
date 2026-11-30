import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { colorTokenName } from '#theme/token_names.ts';

const COLOR_TOKEN_ROLE_PREFIX_LENGTH = colorTokenName('').length;

/**
 * The only colours the library's utilities know: one flat key per colour
 * token role (`primary-hover`, `surface-overlay`...), valued with the token
 * itself. No palette (`blue`, `gray-500`), so a class naming one generates
 * nothing instead of a hard-coded colour.
 */
export const LIBRARY_COLORS: Readonly<Record<string, string>> =
	Object.fromEntries(
		TOKEN_MANIFEST.filter((token) => token.type === 'color').map((token) => [
			token.name.slice(COLOR_TOKEN_ROLE_PREFIX_LENGTH),
			`var(${token.name})`,
		])
	);
