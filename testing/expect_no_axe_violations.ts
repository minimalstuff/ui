import axe from 'axe-core';
import { expect } from 'vitest';

/** Rules that judge a whole page (landmarks, headings), which a component rendered alone is never. */
const PAGE_LEVEL_RULE_IDS = [
	'region',
	'landmark-one-main',
	'page-has-heading-one',
];

/** Asserts that axe finds no violation in `context`, naming each rule and the elements it points at. */
export async function expectNoAxeViolations(context: Element): Promise<void> {
	const results = await axe.run(context, {
		rules: Object.fromEntries(
			PAGE_LEVEL_RULE_IDS.map((id) => [id, { enabled: false }])
		),
	});

	expect(
		results.violations.map(({ id, help, nodes }) => ({
			rule: id,
			help,
			elements: nodes.map(({ target }) => target.join(' ')),
		}))
	).toEqual([]);
}
