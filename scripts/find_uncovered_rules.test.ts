import { describe, expect, test } from 'vitest';

import { findUncoveredRules } from '#node-scripts/find_uncovered_rules.ts';
import type { LibraryRule } from '#node-scripts/list_library_rules.ts';

function buildRule(index: number, isInScope = true): LibraryRule {
	return {
		index,
		startOffset: index * 10,
		selector: `.ms-${index}`,
		mediaText: '',
		isInScope,
	};
}

describe('findUncoveredRules', () => {
	test('should name the rules in scope that no report applied', () => {
		const result = findUncoveredRules(
			[buildRule(0), buildRule(1), buildRule(2)],
			[
				{
					usedRules: [{ sheetHash: 'h', usedRuleIndexes: [0, 2] }],
					tokenReads: [],
				},
			],
			'h'
		);

		expect(result.uncovered.map(({ index }) => index)).toEqual([1]);
	});

	test('should not ask for a rule outside the contract', () => {
		const result = findUncoveredRules(
			[buildRule(0, false)],
			[{ usedRules: [], tokenReads: [] }],
			'h'
		);

		expect(result.uncovered).toEqual([]);
	});

	test('should add up what several stories applied', () => {
		const result = findUncoveredRules(
			[buildRule(0), buildRule(1)],
			[
				{
					usedRules: [{ sheetHash: 'h', usedRuleIndexes: [0] }],
					tokenReads: [],
				},
				{
					usedRules: [{ sheetHash: 'h', usedRuleIndexes: [1] }],
					tokenReads: [],
				},
			],
			'h'
		);

		expect(result.uncovered).toEqual([]);
	});

	test('should refuse a report made against another stylesheet', () => {
		const result = findUncoveredRules(
			[buildRule(0)],
			[
				{
					usedRules: [{ sheetHash: 'old', usedRuleIndexes: [0] }],
					tokenReads: [],
				},
			],
			'h'
		);

		expect(result.staleReports).toBe(1);
		expect(result.uncovered).toHaveLength(1);
	});
});
