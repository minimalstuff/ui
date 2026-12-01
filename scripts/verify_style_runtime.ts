import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { buildTokenMap } from '#node-scripts/build_token_map.ts';
import { findUncoveredRules } from '#node-scripts/find_uncovered_rules.ts';
import { findUnreadTokens } from '#node-scripts/find_unread_tokens.ts';
import { listLibraryRules } from '#node-scripts/list_library_rules.ts';
import { loadStyleCheckReports } from '#node-scripts/load_style_check_reports.ts';
import { findPendingReason } from '#node-scripts/pending_coverage.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const STYLESHEET_PATH = 'dist/minimalstuff-ui.css';
const DEFAULT_REPORT_DIRECTORY = '.cache/style-check/run';
const DEFAULT_TOKEN_MAP_PATH = '.cache/style-check/token_map.json';
const USAGE =
	'Usage: node scripts/verify_style_runtime.ts [--out <dir>] [--map <token_map.json>] [vitest filters...]';

class StyleRuntimeError extends Error {
	readonly code = 'E_STYLE_RUNTIME';
}

function readArguments() {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			out: { type: 'string', default: DEFAULT_REPORT_DIRECTORY },
			map: { type: 'string', default: DEFAULT_TOKEN_MAP_PATH },
		},
		strict: true,
	});
	return {
		reportDirectory: path.resolve(values.out),
		tokenMapPath: path.resolve(values.map),
		filters: positionals,
	};
}

function runStoriesInBrowser(
	reportDirectory: string,
	filters: readonly string[]
): number {
	const result = spawnSync(
		'pnpm',
		['exec', 'vitest', 'run', '--project', 'style-check', ...filters],
		{
			stdio: 'inherit',
			env: {
				...process.env,
				MS_STYLE_CHECK: '1',
				MS_STORY_CSS: 'dist',
				MS_STYLE_CHECK_DIR: reportDirectory,
			},
		}
	);
	return result.status ?? 1;
}

function describeRule(rule: {
	readonly selector: string;
	readonly mediaText: string;
}): string {
	return rule.mediaText === ''
		? rule.selector
		: `${rule.selector} (${rule.mediaText})`;
}

async function checkRun(
	reportDirectory: string,
	tokenMapPath: string,
	isCompleteRun: boolean
): Promise<string[]> {
	const reports = await loadStyleCheckReports(reportDirectory);
	if (reports.length === 0) {
		throw new StyleRuntimeError(`No style check report in ${reportDirectory}`);
	}
	const problems: string[] = [];
	const tokenMap = buildTokenMap(
		reports.flatMap(({ tokenReads }) => tokenReads),
		TOKEN_MANIFEST
	);
	if (!isCompleteRun) return problems;
	await mkdir(path.dirname(tokenMapPath), { recursive: true });
	await writeFile(tokenMapPath, `${JSON.stringify(tokenMap, null, '\t')}\n`);

	const css = await readFile(STYLESHEET_PATH, 'utf8');
	const { uncovered, staleReports } = findUncoveredRules(
		listLibraryRules(css),
		reports,
		createHash('sha1').update(css).digest('hex')
	);
	if (staleReports > 0) {
		problems.push(
			`${staleReports} rule usage reports come from another stylesheet than ${STYLESHEET_PATH}`
		);
	}
	const pending = uncovered.filter((rule) =>
		findPendingReason(describeRule(rule))
	);
	pending.forEach((rule) =>
		console.warn(
			`pending, no story yet: ${describeRule(rule)} (${findPendingReason(describeRule(rule))})`
		)
	);
	problems.push(
		...uncovered
			.filter((rule) => !pending.includes(rule))
			.map((rule) => `rule never applied: ${describeRule(rule)}`),
		...findUnreadTokens(tokenMap, TOKEN_MANIFEST).map(
			(name) => `token read by no slot and not listed as invisible: ${name}`
		)
	);
	return problems;
}

async function run(): Promise<number> {
	const { reportDirectory, tokenMapPath, filters } = readArguments();
	await rm(reportDirectory, { recursive: true, force: true });
	await mkdir(reportDirectory, { recursive: true });
	const status = runStoriesInBrowser(reportDirectory, filters);
	const problems = await checkRun(
		reportDirectory,
		tokenMapPath,
		filters.length === 0
	);
	problems.forEach((problem) => console.error(problem));
	if (filters.length === 0) console.log(`Token map written to ${tokenMapPath}`);
	return status === 0 && problems.length === 0 ? 0 : 1;
}

process.exitCode = await run().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	console.error(USAGE);
	return 1;
});
