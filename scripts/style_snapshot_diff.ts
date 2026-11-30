import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

import { formatDifferencesReport } from '#node-scripts/format_style_differences.ts';
import { loadStyleSnapshots } from '#node-scripts/load_style_snapshots.ts';
import {
	compareSnapshotSets,
	isAllowed,
	summarizeDifferences,
	type AllowlistEntry,
} from '#node-scripts/style_snapshot_comparison.ts';

const USAGE =
	'Usage: node scripts/style_snapshot_diff.ts <baseDir> <headDir> [--allow <allowlist.json>] [--json <report.json>]';

export class StyleSnapshotDiffUsageError extends Error {
	readonly code = 'E_STYLE_SNAPSHOT_DIFF_USAGE';
}

function isAllowlistEntry(value: unknown): value is AllowlistEntry {
	return (
		typeof value === 'object' &&
		value !== null &&
		'reason' in value &&
		typeof value.reason === 'string' &&
		value.reason !== ''
	);
}

async function readAllowlist(
	allowlistPath: string | undefined
): Promise<AllowlistEntry[]> {
	if (!allowlistPath) return [];
	const allowlist: unknown = JSON.parse(await readFile(allowlistPath, 'utf8'));
	if (!Array.isArray(allowlist) || !allowlist.every(isAllowlistEntry)) {
		throw new StyleSnapshotDiffUsageError(
			`${allowlistPath} must be an array of entries, each with a non-empty "reason"`
		);
	}
	return allowlist;
}

function readArguments() {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			allow: { type: 'string' },
			json: { type: 'string' },
		},
	});
	const [baseDirectory, headDirectory] = positionals;
	if (!baseDirectory || !headDirectory || positionals.length > 2) {
		throw new StyleSnapshotDiffUsageError(USAGE);
	}
	return { baseDirectory, headDirectory, ...values };
}

async function run(): Promise<number> {
	const { baseDirectory, headDirectory, allow, json } = readArguments();
	const [baseEntries, headEntries, allowlist] = await Promise.all([
		loadStyleSnapshots(baseDirectory),
		loadStyleSnapshots(headDirectory),
		readAllowlist(allow),
	]);
	const differences = compareSnapshotSets(baseEntries, headEntries);
	const unexpected = differences.filter(
		(difference) => !isAllowed(difference, allowlist)
	);
	const summary = summarizeDifferences(unexpected);
	if (json) {
		await writeFile(
			json,
			JSON.stringify(
				{
					summary,
					allowedCount: differences.length - unexpected.length,
					differences: unexpected,
				},
				null,
				2
			)
		);
	}
	const allowedCount = differences.length - unexpected.length;
	console.log(
		`${baseEntries.length} base stories, ${headEntries.length} head stories, ${allowedCount} allowed difference(s)`
	);
	if (unexpected.length === 0) {
		console.log('No unexpected difference.');
		return 0;
	}
	console.log(formatDifferencesReport(unexpected, summary));
	return 1;
}

process.exitCode = await run().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	return 2;
});
