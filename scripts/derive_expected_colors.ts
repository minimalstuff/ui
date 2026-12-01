import type { BrowserCommand } from 'vitest/node';

import type {
	DeriveExpectation,
	DeriveExpectationRequest,
} from '#node-scripts/derive_fixture_types.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import { parseColor } from '#theme/derive/parse_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

/** What the formulas give every derived token for a request: the Node twin the browser results are compared with. */
export const deriveExpectedColors: BrowserCommand<
	[DeriveExpectationRequest]
> = (_context, request): DeriveExpectation => {
	const entries = TOKEN_MANIFEST.flatMap((token) =>
		token.type === 'color' && token.origin === 'derived' ? [token.name] : []
	).map((name) => [
		name,
		deriveTokenColor(name, request.mode, (baseName) => {
			const override = request.bases[baseName];
			return override === undefined
				? readDefaultColor(baseName, request.mode)
				: parseColor(override);
		}),
	]);
	return Object.fromEntries(entries);
};
