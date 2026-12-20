import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_DIRECTORY = 'src';
const SOURCE_FILE_PATTERN = /\.(?:ts|tsx)$/;
const EXCLUDED_FILE_PATTERN =
	/\.(?:test|stories|states|docs|example)\.|\.d\.ts$/;
const STORYBOOK_ONLY_DIRECTORIES = new Set([
	join(SOURCE_DIRECTORY, 'overview'),
]);

function listFiles(directory: string): string[] {
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = join(directory, entry.name);
		if (entry.isDirectory()) {
			return STORYBOOK_ONLY_DIRECTORIES.has(entryPath)
				? []
				: listFiles(entryPath);
		}
		if (!SOURCE_FILE_PATTERN.test(entry.name)) return [];
		if (EXCLUDED_FILE_PATTERN.test(entry.name)) return [];
		return [entryPath];
	});
}

/** The source files the library ships: no stories, state manifests, tests, declarations or Storybook-only folders. */
export function listLibrarySourceFiles(): string[] {
	return listFiles(SOURCE_DIRECTORY).sort();
}
