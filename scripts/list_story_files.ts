import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const STORY_DIRECTORIES = ['src', 'testing'];
const STORY_FILE_PATTERN = /\.(?:stories|browser\.test)\.tsx$/;

function listFiles(directory: string): string[] {
	if (!existsSync(directory)) return [];
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = join(directory, entry.name);
		if (entry.isDirectory()) return listFiles(entryPath);
		return STORY_FILE_PATTERN.test(entry.name) ? [entryPath] : [];
	});
}

/** Every story file and browser test file the style check looks at, in a fixed order. */
export function listStoryFiles(): string[] {
	return STORY_DIRECTORIES.flatMap(listFiles).sort();
}
