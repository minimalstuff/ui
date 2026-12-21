import { describe, expect, test } from 'vitest';

import { OVERVIEW_GROUPS } from '#site/overview/overview_groups.ts';

/** Every source file one level inside a component folder; only the paths are used, so nothing is imported. */
const COMPONENT_FILE_PATHS = Object.keys(
	import.meta.glob('../../src/components/*/*.{ts,tsx}')
);

/**
 * Folders under `src/components/` that are not a visual component of their
 * own: providers and helpers with nothing to show, shared code, and parts of a
 * component that has its own entry (`menu_group`, `menu_item` and
 * `menu_separator` belong to `Menu`).
 */
const FOLDERS_WITHOUT_ENTRY: ReadonlySet<string> = new Set([
	'client_only',
	'modal_provider',
	'ui_provider',
	'shared',
	'menu_group',
	'menu_item',
	'menu_separator',
]);

/** Folders whose Overview entry is not named after the folder in PascalCase. */
const ENTRY_NAME_BY_FOLDER: Readonly<Record<string, string>> = {
	toast: 'Toaster',
};

function toPascalCase(folderName: string): string {
	return folderName
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join('');
}

function getComponentFolders(): string[] {
	const folders = COMPONENT_FILE_PATHS.map((path) => path.split('/')[4] ?? '');
	return [...new Set(folders)];
}

function getEntryNames(): Set<string> {
	return new Set(
		OVERVIEW_GROUPS.flatMap((group) => group.entries.map(({ name }) => name))
	);
}

describe('Overview groups', () => {
	test('should have an entry for every visual component folder', () => {
		const entryNames = getEntryNames();
		const foldersMissingAnEntry = getComponentFolders()
			.filter((folder) => !FOLDERS_WITHOUT_ENTRY.has(folder))
			.filter(
				(folder) =>
					!entryNames.has(ENTRY_NAME_BY_FOLDER[folder] ?? toPascalCase(folder))
			);

		expect(foldersMissingAnEntry).toEqual([]);
	});

	test('should not list an entry name twice', () => {
		const names = OVERVIEW_GROUPS.flatMap((group) =>
			group.entries.map(({ name }) => name)
		);

		expect(new Set(names).size).toBe(names.length);
	});
});
