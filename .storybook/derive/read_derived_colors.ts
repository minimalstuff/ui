import type { DeriveFixture } from '#node-scripts/derive_fixture_types.ts';
import { readTokenColor } from '#storybook/derive/read_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';

/** The colour of every derived token on an element, by token name. */
export function readDerivedColors(
	scope: Element,
	fixture: Readonly<DeriveFixture>
): Readonly<Record<string, OklabColor>> {
	return Object.fromEntries(
		fixture.derivedTokens.map(({ name }) => [name, readTokenColor(scope, name)])
	);
}
