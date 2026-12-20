import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { buildTokenMap } from '#node-scripts/build_token_map.ts';
import { buildTokenSlots } from '#node-scripts/build_token_slots.ts';
import { findStaleTokenSlots } from '#node-scripts/find_stale_token_slots.ts';
import { findUncoveredRules } from '#node-scripts/find_uncovered_rules.ts';
import { findUnreadTokens } from '#node-scripts/find_unread_tokens.ts';
import { listLibraryRules } from '#node-scripts/list_library_rules.ts';
import { listStoryFiles } from '#node-scripts/list_story_files.ts';
import { loadStyleCheckReports } from '#node-scripts/load_style_check_reports.ts';
import { partitionStoryFiles } from '#node-scripts/partition_story_files.ts';
import {
	readTokenSlots,
	TOKEN_SLOTS_PATH,
} from '#node-scripts/read_token_slots.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const STYLESHEET_PATH = 'dist/minimalstuff-ui.css';
const DEFAULT_REPORT_DIRECTORY = '.cache/style-check/run';
const DEFAULT_TOKEN_MAP_PATH = '.cache/style-check/token_map.json';
const USAGE = [
	'Usage: node scripts/verify_style_runtime.ts [--out <dir>] [--map <token_map.json>] [vitest filters...]',
	'       node scripts/verify_style_runtime.ts --out <dir> --shard <index>/<count>',
	'       node scripts/verify_style_runtime.ts --merge <dir> [--merge <dir>...]',
].join('\n');

class StyleRuntimeError extends Error {
	readonly code = 'E_STYLE_RUNTIME';
}

function readArguments() {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			out: { type: 'string', default: DEFAULT_REPORT_DIRECTORY },
			map: { type: 'string', default: DEFAULT_TOKEN_MAP_PATH },
			shard: { type: 'string' },
			merge: { type: 'string', multiple: true, default: [] },
		},
		strict: true,
	});
	return {
		reportDirectory: path.resolve(values.out),
		tokenMapPath: path.resolve(values.map),
		shard: values.shard,
		mergeDirectories: values.merge.map((directory) => path.resolve(directory)),
		filters: positionals,
	};
}

function runStoriesInBrowser(
	reportDirectory: string,
	vitestArguments: readonly string[]
): number {
	const result = spawnSync(
		'pnpm',
		[
			'exec',
			'vitest',
			'run',
			'--project',
			'style-check',
			'--project',
			'style-check-tests',
			...vitestArguments,
		],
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

/** The Theme page lists the slots that read each token from a committed file: it must say what the complete check measured. */
async function findStaleSlotProblems(
	tokenMap: ReturnType<typeof buildTokenMap>
): Promise<string[]> {
	const staleTokens = findStaleTokenSlots(
		await readTokenSlots(),
		buildTokenSlots(tokenMap)
	);
	if (staleTokens.length === 0) return [];
	return [
		...staleTokens.map((problem) => `${TOKEN_SLOTS_PATH}: ${problem}`),
		`${TOKEN_SLOTS_PATH} is stale: run pnpm style:slots to refresh it from the token map just written, and commit it`,
	];
}

/**
 * What only a complete set of reports can say: the rules no story applied and
 * the tokens no slot reads. Writes the token to slot to property map.
 */
async function checkReports(
	reportDirectories: readonly string[],
	tokenMapPath: string
): Promise<string[]> {
	const reports = (
		await Promise.all(reportDirectories.map(loadStyleCheckReports))
	).flat();
	if (reports.length === 0) {
		throw new StyleRuntimeError('No style check report to read');
	}
	const tokenMap = buildTokenMap(
		reports.flatMap(({ tokenReads }) => tokenReads),
		TOKEN_MANIFEST
	);
	await mkdir(path.dirname(tokenMapPath), { recursive: true });
	await writeFile(tokenMapPath, `${JSON.stringify(tokenMap, null, '\t')}\n`);

	const css = await readFile(STYLESHEET_PATH, 'utf8');
	const { uncovered, staleReports } = findUncoveredRules(
		listLibraryRules(css),
		reports,
		createHash('sha1').update(css).digest('hex')
	);
	const staleProblems =
		staleReports > 0
			? [
					`${staleReports} rule usage reports come from another stylesheet than ${STYLESHEET_PATH}`,
				]
			: [];
	return [
		...staleProblems,
		...(await findStaleSlotProblems(tokenMap)),
		...uncovered.map((rule) => `rule never applied: ${describeRule(rule)}`),
		...findUnreadTokens(tokenMap, TOKEN_MANIFEST).map(
			(name) => `token read by no slot and not listed as invisible: ${name}`
		),
	];
}

async function run(): Promise<number> {
	const { reportDirectory, tokenMapPath, shard, mergeDirectories, filters } =
		readArguments();
	if (mergeDirectories.length > 0) {
		const problems = await checkReports(mergeDirectories, tokenMapPath);
		problems.forEach((problem) => console.error(problem));
		return problems.length === 0 ? 0 : 1;
	}
	await rm(reportDirectory, { recursive: true, force: true });
	await mkdir(reportDirectory, { recursive: true });
	const shardFiles = shard ? partitionStoryFiles(listStoryFiles(), shard) : [];
	const status = runStoriesInBrowser(reportDirectory, [
		...shardFiles,
		...filters,
	]);
	const isComplete = filters.length === 0 && shard === undefined;
	if (!isComplete) return status;
	const problems = await checkReports([reportDirectory], tokenMapPath);
	problems.forEach((problem) => console.error(problem));
	console.log(`Token map written to ${tokenMapPath}`);
	return status === 0 && problems.length === 0 ? 0 : 1;
}

process.exitCode = await run().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	console.error(USAGE);
	return 1;
});
