import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import type { StyleCheckReport } from '#node-scripts/style_check_report.ts';

class StyleCheckReportError extends Error {
	readonly code = 'E_STYLE_CHECK_REPORT';
}

function isStyleCheckReport(value: unknown): value is StyleCheckReport {
	return (
		typeof value === 'object' &&
		value !== null &&
		'usedRules' in value &&
		Array.isArray(value.usedRules) &&
		'tokenReads' in value &&
		Array.isArray(value.tokenReads)
	);
}

async function listReportFiles(directory: string): Promise<string[]> {
	const entries = await readdir(directory, { withFileTypes: true });
	const nested = await Promise.all(
		entries.map(async (entry) => {
			const entryPath = path.join(directory, entry.name);
			if (entry.isDirectory()) return listReportFiles(entryPath);
			return entry.name.endsWith('.json') ? [entryPath] : [];
		})
	);
	return nested.flat();
}

/** Every report the style check wrote under a directory, in a stable order. */
export async function loadStyleCheckReports(
	directory: string
): Promise<StyleCheckReport[]> {
	const files = (await listReportFiles(directory)).sort();
	return Promise.all(
		files.map(async (file) => {
			const report: unknown = JSON.parse(await readFile(file, 'utf8'));
			if (isStyleCheckReport(report)) return report;
			throw new StyleCheckReportError(`${file} is not a style check report`);
		})
	);
}
