import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_DIRECTORY = 'src';
const SOURCE_FILE_PATTERN = /\.(?:ts|tsx)$/;
const EXCLUDED_FILE_PATTERN = /\.(?:test|states|docs|example)\.|\.d\.ts$/;

function listFiles(directory: string): string[] {
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = join(directory, entry.name);
		if (entry.isDirectory()) {
			return listFiles(entryPath);
		}
		if (!SOURCE_FILE_PATTERN.test(entry.name)) return [];
		if (EXCLUDED_FILE_PATTERN.test(entry.name)) return [];
		return [entryPath];
	});
}

/** The source files the library ships: no state manifests, docs, examples, tests or declarations. */
export function listLibrarySourceFiles(): string[] {
	return listFiles(SOURCE_DIRECTORY).sort();
}
