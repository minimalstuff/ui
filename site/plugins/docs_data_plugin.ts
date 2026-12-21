import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

import { inlineReferenceLinks } from '#site/changelog/inline_reference_links.ts';
import { parseChangelog } from '#site/changelog/parse_changelog.ts';
import { removeEmptyUnreleasedSection } from '#site/changelog/remove_empty_unreleased_section.ts';
import {
	buildDocsData,
	listDocsDataSources,
} from '#site/plugins/build_docs_data.ts';

const MODULE_ID = 'virtual:ms-docs-data';
const RESOLVED_MODULE_ID = `\0${MODULE_ID}`;
const CHANGELOG_MODULE_ID = 'virtual:ms-changelog';
const RESOLVED_CHANGELOG_MODULE_ID = `\0${CHANGELOG_MODULE_ID}`;
const CHANGELOG_FILE = 'CHANGELOG.md';

function buildChangelogReleases(rootDirectory: string) {
	const markdown = readFileSync(
		path.join(rootDirectory, CHANGELOG_FILE),
		'utf-8'
	);
	return parseChangelog(
		inlineReferenceLinks(removeEmptyUnreleasedSection(markdown))
	);
}

/**
 * Serves `virtual:ms-docs-data`: `docsData`, the props, history and test titles
 * of each documented component, and `virtual:ms-changelog`: `releases`, the
 * changelog by release.
 */
export function docsDataPlugin(rootDirectory: string): Plugin {
	return {
		name: 'ms-docs-data',
		resolveId(source) {
			if (source === MODULE_ID) return RESOLVED_MODULE_ID;
			if (source === CHANGELOG_MODULE_ID) return RESOLVED_CHANGELOG_MODULE_ID;
			return undefined;
		},
		hotUpdate({ type, file, modules }) {
			if (type !== 'create' || !file.endsWith('.docs.tsx')) return undefined;
			const docsData =
				this.environment.moduleGraph.getModuleById(RESOLVED_MODULE_ID);
			return docsData ? [...modules, docsData] : undefined;
		},
		load(moduleId) {
			if (moduleId === RESOLVED_CHANGELOG_MODULE_ID) {
				this.addWatchFile(path.join(rootDirectory, CHANGELOG_FILE));
				return `export const releases = ${JSON.stringify(buildChangelogReleases(rootDirectory))};`;
			}
			if (moduleId !== RESOLVED_MODULE_ID) return undefined;
			listDocsDataSources(rootDirectory).forEach((file) =>
				this.addWatchFile(file)
			);
			const docsData = buildDocsData(rootDirectory);
			return `export const docsData = ${JSON.stringify(docsData)};`;
		},
	};
}
