import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

import {
	collectStylesheetFacts,
	type PropertyRegistration,
} from '#node-scripts/collect_stylesheet_facts.ts';
import {
	compareUnRegistrations,
	listUnRegistrations,
} from '#node-scripts/compare_property_registrations.ts';
import { createClassNameDetector } from '#node-scripts/create_class_name_detector.ts';
import { findBudgetProblems } from '#node-scripts/find_budget_problems.ts';
import { findDeriveStylesheetProblems } from '#node-scripts/find_derive_stylesheet_problems.ts';
import {
	findStyleTokenViolations,
	type StyleTokenRule,
	type StyleTokenViolation,
} from '#node-scripts/find_style_token_violations.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

/**
 * `report` prints the problems and exits 0; `blocking` also exits 1. The
 * components use the tokens, so the check blocks the build.
 */
const STYLE_TOKEN_CHECK_MODE: 'report' | 'blocking' = 'blocking';
const STYLESHEET_PATH = 'dist/minimalstuff-ui.css';
const DERIVE_STYLESHEET_PATH = 'dist/derive.css';
const UN_PROPERTY_SNAPSHOT_PATH = 'scripts/un_property_snapshot.json';
const DETAILS_FLAG = '--details';
const UPDATE_SNAPSHOT_FLAG = '--update-snapshot';
/** The stylesheet size with the component hooks (92.89 KB, 14.35 KB gzipped) plus about 1.5 %. The hooks added 4.1 KB to the 88.75 KB before them: every hook utility spells its fallback out (a token, or a spacing step), and the modal widths and the kbd font sizes come in one rule per size. `Notice` and its four hooks brought it to 94.2 KB (14.66 KB gzipped), then `Chip`, `SegmentedControl` and the forced-colors icon rule to 95.4 KB (14.92 KB gzipped), the same margin kept. */
const STYLESHEET_BUDGET = {
	maximumRawBytes: 96_900,
	maximumGzipBytes: 15_150,
};

const RULE_EXPLANATIONS: Readonly<Record<StyleTokenRule, string>> = {
	'foreign-variable':
		'a custom property outside --ms-* and --un-* is declared, read or registered',
	'unregistered-un-read':
		'an --un-* variable is read without an @property registration, so it inherits from an app',
	'unknown-token-read':
		'a --ms-* variable is read that the manifest does not list',
	'unread-hook':
		'a hook of the manifest is read by no rule of the stylesheet (a typo in the component, or a hook nothing uses)',
	'source-read-outside-preflight':
		'a rule outside the token preflight reads a --ms-light-* or --ms-dark-* source',
	'unprefixed-class': 'a class name does not start with ms- after its variants',
	'unprefixed-keyframes': 'a @keyframes name does not start with ms-',
	'default-wind4-collision':
		'a default unprefixed presetWind4 generates the same class name',
	'unclassified-property':
		'a property is not in scripts/style_property_classes.ts',
	'hook-fallback-literal':
		'the fallback of a hook is a free style value, not a token expression or an admitted constant (scripts/hook_fallback_exceptions.ts lists the justified ones)',
	'style-literal':
		'a declaration holds a literal style value instead of a token',
};

/** `derive.css` at 29.1 KB (2.65 KB gzipped): one formula per derived colour token, in each mode on `html` and again in each group's two local rules, plus about 1.5 %. */
const DERIVE_STYLESHEET_BUDGET = {
	maximumRawBytes: 29_600,
	maximumGzipBytes: 2_720,
};

function countByRule(
	violations: readonly StyleTokenViolation[]
): Map<StyleTokenRule, number> {
	const counts = new Map<StyleTokenRule, number>();
	for (const { rule } of violations) {
		counts.set(rule, (counts.get(rule) ?? 0) + 1);
	}
	return counts;
}

function listUniqueViolations(
	violations: readonly StyleTokenViolation[]
): string[] {
	return Array.from(
		new Set(violations.map(({ rule, subject }) => `${rule}: ${subject}`))
	).toSorted();
}

function isPropertyRegistration(value: unknown): value is PropertyRegistration {
	if (typeof value !== 'object' || value === null) return false;
	return (
		'name' in value &&
		typeof value.name === 'string' &&
		'syntax' in value &&
		typeof value.syntax === 'string' &&
		'inherits' in value &&
		typeof value.inherits === 'string'
	);
}

function readSnapshot(): PropertyRegistration[] {
	if (!existsSync(UN_PROPERTY_SNAPSHOT_PATH)) return [];
	const snapshot: unknown = JSON.parse(
		readFileSync(UN_PROPERTY_SNAPSHOT_PATH, 'utf-8')
	);
	if (!Array.isArray(snapshot) || !snapshot.every(isPropertyRegistration)) {
		throw new Error(
			`${UN_PROPERTY_SNAPSHOT_PATH} is not a list of registrations.`
		);
	}
	return snapshot;
}

function reportProblems(problems: readonly string[]): void {
	problems.forEach((problem) => console.error(problem));
}

function checkDeriveStylesheet(): string[] {
	if (!existsSync(DERIVE_STYLESHEET_PATH)) {
		return [`${DERIVE_STYLESHEET_PATH} was not built.`];
	}
	const css = readFileSync(DERIVE_STYLESHEET_PATH, 'utf-8');
	const colorTokens = TOKEN_MANIFEST.filter((token) => token.type === 'color');
	return [
		...findDeriveStylesheetProblems(css, colorTokens),
		...findBudgetProblems(
			{ rawBytes: Buffer.byteLength(css), gzipBytes: gzipSync(css).length },
			DERIVE_STYLESHEET_BUDGET
		).map((problem) => `${DERIVE_STYLESHEET_PATH}: ${problem}`),
	];
}

function summarize(violations: readonly StyleTokenViolation[]): string[] {
	return Array.from(countByRule(violations), ([rule, count]) => {
		return `${String(count).padStart(5)} ${rule}: ${RULE_EXPLANATIONS[rule]}`;
	});
}

function summarizeSnapshot(snapshotProblems: readonly string[]): string[] {
	if (snapshotProblems.length === 0) return [];
	return [
		`${String(snapshotProblems.length).padStart(5)} @property: registrations differ from ${UN_PROPERTY_SNAPSHOT_PATH} (run with --update-snapshot to accept)`,
	];
}

async function main(): Promise<void> {
	const css = readFileSync(STYLESHEET_PATH, 'utf-8');
	const facts = collectStylesheetFacts(css);
	const registrations = listUnRegistrations(facts.registrations);

	if (process.argv.includes(UPDATE_SNAPSHOT_FLAG)) {
		writeFileSync(
			UN_PROPERTY_SNAPSHOT_PATH,
			`${JSON.stringify(registrations, null, '\t')}\n`
		);
		return;
	}

	const detector = await createClassNameDetector();
	const violations = await findStyleTokenViolations(facts, {
		manifestNames: new Set(TOKEN_MANIFEST.map(({ name }) => name)),
		hookNames: new Set(
			TOKEN_MANIFEST.filter(({ kind }) => kind === 'hook').map(
				({ name }) => name
			)
		),
		isGeneratedByDefaultWind4: (className) =>
			detector.isGeneratedByDefaultWind4(className),
	});
	const sizeProblems = findBudgetProblems(
		{
			rawBytes: Buffer.byteLength(css),
			gzipBytes: gzipSync(css).length,
		},
		STYLESHEET_BUDGET
	);
	const snapshotProblems = compareUnRegistrations(
		readSnapshot(),
		registrations
	);
	const deriveProblems = checkDeriveStylesheet();
	const problemCount =
		violations.length +
		sizeProblems.length +
		snapshotProblems.length +
		deriveProblems.length;

	if (problemCount === 0) return;
	if (process.argv.includes(DETAILS_FLAG)) {
		reportProblems(listUniqueViolations(violations));
		reportProblems(snapshotProblems.map((problem) => `@property ${problem}`));
	}
	reportProblems(sizeProblems);
	reportProblems(deriveProblems);
	reportProblems([
		'',
		'Stylesheet token problems per rule:',
		...summarize(violations),
		...summarizeSnapshot(snapshotProblems),
	]);
	if (STYLE_TOKEN_CHECK_MODE === 'blocking') process.exit(1);
	console.error(
		`\nReport mode: ${problemCount} problems (--details lists each one).`
	);
}

if (import.meta.main) {
	await main();
}
