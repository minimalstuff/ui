import { expect, test } from 'vitest';

import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import { measureVisibleDistance } from '#theme/derive/measure_visible_distance.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { READABILITY_EXCEPTIONS } from '#theme/derive/readability_exceptions.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type { ColorMode } from '#theme/token_names.ts';
import type { DerivedColorToken } from '#theme/token_types.ts';

const MAXIMUM_DELTA_E = 0.02;
const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

function listDerivedTokens(): readonly DerivedColorToken[] {
	return TOKEN_MANIFEST.filter(
		(token) => token.type === 'color' && token.origin === 'derived'
	);
}

const CASES = listDerivedTokens().flatMap((token) =>
	COLOR_MODES.map((mode) => [token.name, mode] as const)
);

test('should derive 54 colour tokens, each with a formula in both modes', () => {
	const derivedTokens = listDerivedTokens();

	expect(derivedTokens).toHaveLength(54);
	expect(
		derivedTokens.every(
			({ derivation }) => derivation.light.kind && derivation.dark.kind
		)
	).toBe(true);
});

test.each(CASES)(
	'should give %s in %s mode, derived from the default bases, within 0.02 of its default',
	(tokenName, mode) => {
		const derived = deriveTokenColor(tokenName, mode, (baseName) =>
			readDefaultColor(baseName, mode)
		);

		const distance = measureVisibleDistance(
			derived,
			readDefaultColor(tokenName, mode),
			mode
		);

		expect(distance).toBeLessThanOrEqual(
			READABILITY_EXCEPTIONS[`${tokenName} ${mode}`] ?? MAXIMUM_DELTA_E
		);
	}
);
