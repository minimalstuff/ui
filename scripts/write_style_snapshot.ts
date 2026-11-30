import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { BrowserCommand } from 'vitest/node';

import type { StorySnapshot } from '#node-scripts/style_snapshot_types.ts';

const SNAPSHOT_DIRECTORY_VARIABLE = 'MS_STYLE_SNAPSHOT_DIR';
const INSTANCE_NAME_PATTERN = /\(([^)]+)\)\s*$/;
const UNSAFE_FILE_NAME_CHARACTERS = /[\\/\0]/g;

class StyleSnapshotWriteError extends Error {
	readonly code = 'E_STYLE_SNAPSHOT_WRITE';
}

function readSnapshotDirectory(): string {
	const snapshotDirectory = process.env[SNAPSHOT_DIRECTORY_VARIABLE];
	if (snapshotDirectory) return path.resolve(snapshotDirectory);
	throw new StyleSnapshotWriteError(
		`${SNAPSHOT_DIRECTORY_VARIABLE} must be set to write style snapshots`
	);
}

function readInstanceName(projectName: string): string {
	return INSTANCE_NAME_PATTERN.exec(projectName)?.[1] ?? projectName;
}

function buildSnapshotFilePath(
	snapshotDirectory: string,
	instanceName: string,
	storyFile: string,
	storyName: string
): string {
	const fileName = `${storyName.replace(UNSAFE_FILE_NAME_CHARACTERS, '_')}.json`;
	const filePath = path.resolve(
		snapshotDirectory,
		instanceName,
		storyFile,
		fileName
	);
	if (filePath.startsWith(snapshotDirectory + path.sep)) return filePath;
	throw new StyleSnapshotWriteError(
		`Refusing to write outside ${snapshotDirectory}`
	);
}

/**
 * Writes the snapshot of one story to
 * `<MS_STYLE_SNAPSHOT_DIR>/<instance>/<story file relative to the repo>/<story>.json`.
 */
export const writeStyleSnapshot: BrowserCommand<
	[storyName: string, snapshot: StorySnapshot]
> = async (context, storyName, snapshot) => {
	if (!context.testPath) {
		throw new StyleSnapshotWriteError('No test path for the story');
	}
	const storyFile = path.relative(
		context.project.config.root,
		context.testPath
	);
	const filePath = buildSnapshotFilePath(
		readSnapshotDirectory(),
		readInstanceName(context.project.name),
		storyFile,
		storyName
	);
	await mkdir(path.dirname(filePath), { recursive: true });
	await writeFile(filePath, JSON.stringify(snapshot));
};
