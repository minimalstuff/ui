import { expect, test } from 'vitest';

import { findBudgetProblems } from '#scripts/find_budget_problems';

const BUDGET = { maximumRawBytes: 1000, maximumGzipBytes: 200 };

test('should report nothing when both sizes are within budget', () => {
	expect(
		findBudgetProblems({ rawBytes: 1000, gzipBytes: 200 }, BUDGET)
	).toEqual([]);
});

test('should report each measure that goes over its budget', () => {
	expect(
		findBudgetProblems({ rawBytes: 1001, gzipBytes: 201 }, BUDGET)
	).toEqual([
		'The stylesheet weighs 1001 bytes, over its budget of 1000.',
		'The stylesheet weighs 201 bytes gzipped, over its budget of 200.',
	]);
});
