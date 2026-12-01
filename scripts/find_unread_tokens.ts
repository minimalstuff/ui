import type { TokenMap } from '#node-scripts/build_token_map.ts';
import { findInvisibleReason } from '#node-scripts/invisible_tokens.ts';
import type { Token } from '#theme/token_types.ts';

/** The tokens of the manifest that no slot reads in any story and that are not listed as invisible. */
export function findUnreadTokens(
	tokenMap: TokenMap,
	tokens: readonly Token[]
): string[] {
	return tokens
		.filter(
			(token) =>
				!(token.name in tokenMap) && findInvisibleReason(token) === undefined
		)
		.map(({ name }) => name);
}
