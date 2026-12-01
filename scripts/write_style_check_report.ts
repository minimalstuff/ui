import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { BrowserCommand } from 'vitest/node';

import type { StyleCheckReport } from '#node-scripts/style_check_report.ts';

const REPORT_DIRECTORY_VARIABLE = 'MS_STYLE_CHECK_DIR';
const INSTANCE_NAME_PATTERN = /\(([^)]+)\)\s*$/;
const UNSAFE_FILE_NAME_CHARACTERS = /[\\/\0]/g;

class StyleCheckWriteError extends Error {
	readonly code = 'E_STYLE_CHECK_WRITE';
}

function readReportDirectory(): string {
	const reportDirectory = process.env[REPORT_DIRECTORY_VARIABLE];
	if (reportDirectory) return path.resolve(reportDirectory);
	throw new StyleCheckWriteError(
		`${REPORT_DIRECTORY_VARIABLE} must be set to write style check reports`
	);
}

function readInstanceName(projectName: string): string {
	return INSTANCE_NAME_PATTERN.exec(projectName)?.[1] ?? projectName;
}

function buildReportFilePath(
	reportDirectory: string,
	instanceName: string,
	storyFile: string,
	storyName: string
): string {
	const fileName = `${storyName.replace(UNSAFE_FILE_NAME_CHARACTERS, '_')}.json`;
	const filePath = path.resolve(
		reportDirectory,
		instanceName,
		storyFile,
		fileName
	);
	if (filePath.startsWith(reportDirectory + path.sep)) return filePath;
	throw new StyleCheckWriteError(
		`Refusing to write outside ${reportDirectory}`
	);
}

/**
 * Writes what the style check learned from one story to
 * `<MS_STYLE_CHECK_DIR>/<instance>/<story file relative to the repo>/<story>.json`.
 */
export const writeStyleCheckReport: BrowserCommand<
	[storyName: string, report: StyleCheckReport]
> = async (context, storyName, report) => {
	if (!context.testPath) {
		throw new StyleCheckWriteError('No test path for the story');
	}
	const storyFile = path.relative(
		context.project.config.root,
		context.testPath
	);
	const filePath = buildReportFilePath(
		readReportDirectory(),
		readInstanceName(context.project.name),
		storyFile,
		storyName
	);
	await mkdir(path.dirname(filePath), { recursive: true });
	await writeFile(filePath, JSON.stringify(report));
};
