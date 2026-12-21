import type { ChangelogRelease } from '#site/changelog/parse_changelog.ts';
import type { ComponentDocsData } from '#site/plugins/docs_data_types.ts';
import type { NavigationEntry } from '#site/registry/build_navigation.ts';
import type { SitePage } from '#site/routing/site_pages.ts';
import type { SearchEntry } from '#site/search/search_entry.ts';
import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

const MARKDOWN_MARKS = /[`*]/g;
const PROPS_HASH = '#props';
const TOKENS_PATH = 'tokens';
const CHANGELOG_PATH = 'changelog';

type SearchSources = {
	readonly pages: readonly SitePage[];
	readonly components: readonly NavigationEntry[];
	readonly docsData: Readonly<Record<string, ComponentDocsData>>;
	readonly themeReference: ThemeReference;
	readonly releases: readonly ChangelogRelease[];
	readonly toSlug: (componentName: string) => string;
};

function buildPageEntries({ pages }: SearchSources): SearchEntry[] {
	return pages.map(({ title, group, path }) => ({
		kind: 'Page',
		title,
		detail: group,
		path,
	}));
}

function buildComponentEntries(sources: SearchSources): SearchEntry[] {
	return sources.components.map(({ name }) => ({
		kind: 'Component',
		title: name,
		detail: 'Component',
		path: `components/${sources.toSlug(name)}`,
	}));
}

function buildPropEntries(sources: SearchSources): SearchEntry[] {
	return sources.components.flatMap(({ name }) =>
		(sources.docsData[name]?.props ?? []).map((prop) => ({
			kind: 'Prop' as const,
			title: prop.name,
			detail: name,
			path: `components/${sources.toSlug(name)}${PROPS_HASH}`,
		}))
	);
}

function buildTokenEntries({ themeReference }: SearchSources): SearchEntry[] {
	const tokens = themeReference.sections.flatMap(({ tokens: list }) => list);
	const hooks = themeReference.hookGroups.flatMap(
		({ component, hooks: list }) =>
			list.map((hook) => ({ name: hook.name, description: component }))
	);
	return [...tokens, ...hooks].map(({ name, description }) => ({
		kind: 'Token',
		title: name,
		detail: description,
		path: TOKENS_PATH,
	}));
}

function buildChangelogEntries({ releases }: SearchSources): SearchEntry[] {
	return releases.flatMap(({ version, items }) =>
		items.map(({ kind, text }) => ({
			kind: 'Changelog' as const,
			title: text.replace(MARKDOWN_MARKS, ''),
			detail: `${version} ${kind}`,
			path: CHANGELOG_PATH,
		}))
	);
}

/** Everything the search finds: pages, components, props, tokens and hooks, and changelog entries. */
export function buildSearchIndex(sources: SearchSources): SearchEntry[] {
	return [
		...buildPageEntries(sources),
		...buildComponentEntries(sources),
		...buildPropEntries(sources),
		...buildTokenEntries(sources),
		...buildChangelogEntries(sources),
	];
}
