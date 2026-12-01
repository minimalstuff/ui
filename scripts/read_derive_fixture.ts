import { readFile } from 'node:fs/promises';
import type { BrowserCommand } from 'vitest/node';

import type {
	DeriveFixture,
	DerivedTokenFact,
} from '#node-scripts/derive_fixture_types.ts';
import { DERIVE_SUPPORTS_GUARD } from '#theme/derive/derive_supports_guard.ts';
import { findDerivedGroup } from '#theme/derive/find_derived_group.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type { ColorToken } from '#theme/token_types.ts';

const STYLE_SHEET_PATH = 'dist/minimalstuff-ui.css';
const DERIVE_SHEET_PATH = 'dist/derive.css';

function listDerivedTokenFacts(): readonly DerivedTokenFact[] {
	const colorTokens: readonly ColorToken[] = TOKEN_MANIFEST.filter(
		(token) => token.type === 'color'
	);
	return colorTokens.flatMap((token) =>
		token.origin === 'derived'
			? [
					{
						name: token.name,
						group: findDerivedGroup(token, 'light', colorTokens),
					},
				]
			: []
	);
}

/** The built stylesheets, the guard of `derive.css` and the derived tokens with their group: the browser cannot load the manifest or the files itself. */
export const readDeriveFixture: BrowserCommand<
	[]
> = async (): Promise<DeriveFixture> => ({
	styleSheet: await readFile(STYLE_SHEET_PATH, 'utf-8'),
	deriveSheet: await readFile(DERIVE_SHEET_PATH, 'utf-8'),
	guardCondition: DERIVE_SUPPORTS_GUARD.replace('@supports ', ''),
	derivedTokens: listDerivedTokenFacts(),
});
