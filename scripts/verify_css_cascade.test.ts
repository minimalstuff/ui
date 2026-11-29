import { expect, test } from 'vitest';

import {
	computeSpecificity,
	findMixedSpecificityIsSelectors,
} from '#scripts/verify_css_cascade';

const OUTLINE_HIDDEN_SELECTOR =
	':is(.has-\\[\\:focus-visible\\]\\:outline-hidden:has(:focus-visible),.outline-hidden)';
const RING_SELECTOR =
	':is(.ring-red-500,.dark .dark\\:ring-red-400,.focus\\:ring-red-500:focus)';

test('should report the outline-hidden selector merged into :is()', () => {
	const stylesheet = `${OUTLINE_HIDDEN_SELECTOR}{outline-style:none}`;

	expect(findMixedSpecificityIsSelectors(stylesheet)).toEqual([
		OUTLINE_HIDDEN_SELECTOR,
	]);
});

test('should report the ring-red-500 selector merged into :is()', () => {
	const stylesheet = `.a{color:red}@media (min-width:40rem){${RING_SELECTOR}{--tw-ring-color:red}}`;

	expect(findMixedSpecificityIsSelectors(stylesheet)).toEqual([RING_SELECTOR]);
});

test('should accept an :is() whose arguments share one specificity', () => {
	expect(findMixedSpecificityIsSelectors(':is(.a,.b){color:red}')).toEqual([]);
});

test('should accept a selector list without :is()', () => {
	const stylesheet = '.a:has(:focus-visible),.b{outline-style:none}';

	expect(findMixedSpecificityIsSelectors(stylesheet)).toEqual([]);
});

test('should count an escaped class name as one class', () => {
	expect(
		computeSpecificity('.focus-visible\\:outline-2:focus-visible')
	).toEqual([0, 2, 0]);
});

test('should count ids, attributes, types and pseudo-elements', () => {
	expect(computeSpecificity('a#main[href^="x:y"]::before')).toEqual([1, 1, 2]);
});

test('should take the highest argument of :is(), :not() and :has()', () => {
	expect(computeSpecificity('.a:not(.b,#c):has(div)')).toEqual([1, 1, 1]);
});

test('should give :where() no specificity', () => {
	expect(computeSpecificity(':where(#a,.b)')).toEqual([0, 0, 0]);
});

test.each([':-webkit-any', ':-moz-any', ':matches'])(
	'should report mixed specificity inside %s()',
	(pseudoClass) => {
		const selector = `${pseudoClass}(.a:has(:focus-visible),.b)`;

		expect(findMixedSpecificityIsSelectors(`${selector}{color:red}`)).toEqual([
			selector,
		]);
	}
);
