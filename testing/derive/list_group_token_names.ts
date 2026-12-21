import type { DeriveFixture } from '#node-scripts/derive_fixture_types.ts';

/** The derived tokens of the given groups. */
export function listGroupTokenNames(
	fixture: Readonly<DeriveFixture>,
	groups: readonly string[]
): readonly string[] {
	return fixture.derivedTokens
		.filter(({ group }) => groups.includes(group))
		.map(({ name }) => name);
}
