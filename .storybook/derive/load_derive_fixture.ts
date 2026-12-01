import { afterEach, beforeAll } from 'vitest';
import { commands } from 'vitest/browser';

import type { DeriveFixture } from '#node-scripts/derive_fixture_types.ts';
import { resetDerivePage } from '#storybook/derive/reset_derive_page.ts';

/** Loads the fixture of the built stylesheets once per file and cleans the page after each check. Returns the reader of the fixture. */
export function loadDeriveFixture(): () => DeriveFixture {
	let fixture: DeriveFixture | undefined;
	beforeAll(async () => {
		fixture = await commands.readDeriveFixture();
	});
	afterEach(resetDerivePage);
	return () => {
		if (fixture === undefined) throw new Error('The fixture is not loaded.');
		return fixture;
	};
}
