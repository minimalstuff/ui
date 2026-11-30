import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import type {
	SnapshotEntry,
	StorySnapshot,
} from '#node-scripts/style_snapshot_types.ts';

const SNAPSHOT_EXTENSION = '.json';

class StyleSnapshotLoadError extends Error {
	readonly code = 'E_STYLE_SNAPSHOT_LOAD';
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStorySnapshot(value: unknown): value is StorySnapshot {
	return isRecord(value) && isRecord(value.rest) && isRecord(value.states);
}

async function listSnapshotFiles(directory: string): Promise<string[]> {
	const directoryEntries = await readdir(directory, {
		recursive: true,
		withFileTypes: true,
	});
	return directoryEntries
		.filter(
			(entry) => entry.isFile() && entry.name.endsWith(SNAPSHOT_EXTENSION)
		)
		.map((entry) => path.join(entry.parentPath, entry.name));
}

async function loadSnapshotFile(
	rootDirectory: string,
	filePath: string
): Promise<SnapshotEntry> {
	const relativePath = path.relative(rootDirectory, filePath);
	const [instance, ...rest] = relativePath.split(path.sep);
	const fileName = rest.pop() ?? '';
	const snapshot: unknown = JSON.parse(await readFile(filePath, 'utf8'));
	if (!instance || !isStorySnapshot(snapshot)) {
		throw new StyleSnapshotLoadError(`Not a style snapshot: ${filePath}`);
	}
	return {
		instance,
		storyFile: rest.join('/'),
		story: fileName.slice(0, -SNAPSHOT_EXTENSION.length),
		snapshot,
	};
}

/** Loads every `<instance>/<story file>/<story>.json` file of a snapshot directory. */
export async function loadStyleSnapshots(
	directory: string
): Promise<SnapshotEntry[]> {
	const rootDirectory = path.resolve(directory);
	const filePaths = await listSnapshotFiles(rootDirectory).catch(() => {
		throw new StyleSnapshotLoadError(
			`Cannot read snapshot directory ${directory}`
		);
	});
	if (filePaths.length === 0) {
		throw new StyleSnapshotLoadError(`No snapshot found in ${directory}`);
	}
	return Promise.all(
		filePaths.map((filePath) => loadSnapshotFile(rootDirectory, filePath))
	);
}
