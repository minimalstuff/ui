import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import {
	getComponentFile,
	getDocsBaseName,
	toComponentName,
} from '#site/plugins/component_file_names.ts';
import { createLibraryProgram } from '#site/plugins/create_library_program.ts';
import type { ComponentDocsData } from '#site/plugins/docs_data_types.ts';
import { extractComponentProps } from '#site/plugins/extract_component_props.ts';
import { readChangelogEntries } from '#site/plugins/read_changelog_entries.ts';
import { readTestTitles } from '#site/plugins/read_test_titles.ts';

const CHANGELOG_FILE = 'CHANGELOG.md';
const COMPONENTS_DIRECTORY = 'src/components';
const SHARED_DIRECTORY = 'src/components/shared';
const TEST_FILE_PATTERN = /\.test\.tsx?$/;
const SOURCE_FILE_PATTERN = /\.tsx?$/;
const NON_SOURCE_FILE_PATTERN = /\.(?:test|stories)\.tsx?$/;

function listDocsFiles(rootDirectory: string): string[] {
	const componentsDirectory = path.join(rootDirectory, COMPONENTS_DIRECTORY);
	return readdirSync(componentsDirectory, { recursive: true })
		.map(String)
		.filter((file) => file.endsWith('.docs.tsx'))
		.map((file) => path.join(componentsDirectory, file))
		.sort();
}

/** The test files of a component: those of its folder named after it. */
function listTestFiles(docsFile: string): string[] {
	const directory = path.dirname(docsFile);
	const baseName = getDocsBaseName(docsFile);
	return readdirSync(directory)
		.filter((file) => file.startsWith(baseName) && TEST_FILE_PATTERN.test(file))
		.sort()
		.map((file) => path.join(directory, file));
}

/** The sources of a directory, tests and stories aside. */
function listSourceFiles(directory: string): string[] {
	return readdirSync(directory)
		.filter((file) => SOURCE_FILE_PATTERN.test(file))
		.filter((file) => !NON_SOURCE_FILE_PATTERN.test(file))
		.sort()
		.map((file) => path.join(directory, file));
}

/**
 * The files a change of which changes the docs data: props and their defaults
 * are declared next to a component or in `shared/`.
 */
export function listDocsDataSources(rootDirectory: string): string[] {
	const docsFiles = listDocsFiles(rootDirectory);
	const directories = new Set([
		path.join(rootDirectory, SHARED_DIRECTORY),
		...docsFiles.map((docsFile) => path.dirname(docsFile)),
	]);
	const files = [
		path.join(rootDirectory, CHANGELOG_FILE),
		...[...directories].flatMap(listSourceFiles),
		...docsFiles.flatMap(listTestFiles),
	];
	return [...new Set(files)];
}

/** The data of every documented component, by exported name. */
export function buildDocsData(
	rootDirectory: string
): Record<string, ComponentDocsData> {
	const docsFiles = listDocsFiles(rootDirectory);
	const program = createLibraryProgram(
		rootDirectory,
		docsFiles.map(getComponentFile)
	);
	const changelog = readFileSync(
		path.join(rootDirectory, CHANGELOG_FILE),
		'utf-8'
	);
	return Object.fromEntries(
		docsFiles.map((docsFile) => {
			const name = toComponentName(getDocsBaseName(docsFile));
			const data: ComponentDocsData = {
				props: extractComponentProps(
					program,
					rootDirectory,
					getComponentFile(docsFile),
					`${name}Props`
				),
				history: readChangelogEntries(changelog, name),
				testGroups: listTestFiles(docsFile).flatMap((file) =>
					readTestTitles(readFileSync(file, 'utf-8'))
				),
			};
			return [name, data];
		})
	);
}
