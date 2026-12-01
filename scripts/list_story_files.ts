import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const STORY_DIRECTORY = 'src';
const STORY_FILE_PATTERN = /\.stories\.tsx$/;

function listFiles(directory: string): string[] {
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = join(directory, entry.name);
		if (entry.isDirectory()) return listFiles(entryPath);
		return STORY_FILE_PATTERN.test(entry.name) ? [entryPath] : [];
	});
}

/** Every story file of the library, in a fixed order. */
export function listStoryFiles(): string[] {
	return listFiles(STORY_DIRECTORY).sort();
}
