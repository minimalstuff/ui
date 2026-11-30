import { readFileSync } from 'node:fs';

import { createClassNameDetector } from '#node-scripts/create_class_name_detector.ts';
import {
	findClassNameViolations,
	type ClassNameRule,
	type ClassNameViolation,
} from '#node-scripts/find_class_name_violations.ts';
import { listLibrarySourceFiles } from '#node-scripts/list_library_source_files.ts';

/**
 * `report` prints the violations and exits 0; `blocking` also exits 1. The
 * components use the `ms-` prefix and the colour roles, so the check blocks.
 */
const CLASS_NAME_CHECK_MODE: 'report' | 'blocking' = 'blocking';
const DETAILS_FLAG = '--details';

const RULE_EXPLANATIONS: Readonly<Record<ClassNameRule, string>> = {
	unprefixed:
		'the utility has no ms- prefix: an app generating the same class would restyle the library',
	'not-generated':
		'the library config generates nothing for this class (typo, palette colour or unsupported utility)',
	'dark-variant':
		'dark: variants are replaced by colour tokens that switch with the mode',
	'palette-color':
		'colours come from tokens (ms-bg-primary), never from the palette',
	'attribute-group-variant':
		'group-aria-* and group-data-* expect the unprefixed .group marker: use group-[[aria-...]]: with ms-group',
	'opacity-modifier':
		'opacity modifiers are replaced by tokens that carry their own alpha',
};

function countByRule(
	violations: readonly ClassNameViolation[]
): Map<ClassNameRule, number> {
	const counts = new Map<ClassNameRule, number>();
	for (const { rule } of violations) {
		counts.set(rule, (counts.get(rule) ?? 0) + 1);
	}
	return counts;
}

function formatViolation(violation: ClassNameViolation): string {
	return `${violation.filePath}:${violation.line}: ${violation.token} (${violation.rule})`;
}

function formatSummary(violations: readonly ClassNameViolation[]): string {
	const lines = Array.from(countByRule(violations), ([rule, count]) => {
		return `${String(count).padStart(5)} ${rule}: ${RULE_EXPLANATIONS[rule]}`;
	});
	return ['', 'Class name violations per rule:', ...lines].join('\n');
}

async function main(): Promise<void> {
	const detector = await createClassNameDetector();
	const results = await Promise.all(
		listLibrarySourceFiles().map((filePath) =>
			findClassNameViolations(
				readFileSync(filePath, 'utf-8'),
				filePath,
				detector
			)
		)
	);
	const violations = results.flat();

	if (violations.length === 0) return;
	if (process.argv.includes(DETAILS_FLAG)) {
		violations.map(formatViolation).forEach((line) => console.error(line));
	}
	console.error(formatSummary(violations));
	if (CLASS_NAME_CHECK_MODE === 'blocking') process.exit(1);
	console.error(
		`\nReport mode: ${violations.length} violations (--details lists each one).`
	);
}

if (import.meta.main) {
	await main();
}
