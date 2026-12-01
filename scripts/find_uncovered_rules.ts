import type { LibraryRule } from '#node-scripts/list_library_rules.ts';
import type { StyleCheckReport } from '#node-scripts/style_check_report.ts';

/**
 * The rules of the contract that no story ever applied: not matched by any
 * element, in any mode, state, width or motion preference the run covers. A
 * report that refers to another stylesheet than the one of the build is a
 * problem of its own, since its positions mean nothing here.
 */
export function findUncoveredRules(
	rules: readonly LibraryRule[],
	reports: readonly StyleCheckReport[],
	sheetHash: string
): { uncovered: LibraryRule[]; staleReports: number } {
	const usedIndexes = new Set<number>();
	let staleReports = 0;
	for (const { usedRules } of reports) {
		for (const usage of usedRules) {
			if (usage.sheetHash !== sheetHash) {
				staleReports += 1;
				continue;
			}
			usage.usedRuleIndexes.forEach((index) => usedIndexes.add(index));
		}
	}
	return {
		uncovered: rules.filter(
			(rule) => rule.isInScope && !usedIndexes.has(rule.index)
		),
		staleReports,
	};
}
