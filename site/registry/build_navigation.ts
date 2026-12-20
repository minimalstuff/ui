import {
	DOCS_SECTIONS,
	type DocsSection,
	type RegisteredDocs,
} from '#site/docs_format.ts';

export type NavigationEntry = {
	readonly name: string;
	readonly slug: string;
	readonly docs?: RegisteredDocs;
};

export type NavigationSection = {
	readonly title: DocsSection;
	readonly entries: readonly NavigationEntry[];
};

/** `confirm-modal` for `ConfirmModal`. */
export function toSlug(componentName: string): string {
	return componentName
		.replace(/(?<=[a-z0-9])[A-Z]/g, (letter) => `-${letter}`)
		.toLowerCase();
}

/** The sections of the navigation: documented components and pending ones, by name. */
export function buildNavigation(
	documented: readonly RegisteredDocs[],
	pending: Readonly<Record<DocsSection, readonly string[]>>
): NavigationSection[] {
	return DOCS_SECTIONS.map((section) => {
		const withDocs = documented
			.filter((docs) => docs.section === section)
			.map((docs) => ({ name: docs.name, slug: toSlug(docs.name), docs }));
		const withoutDocs = pending[section]
			.filter((name) => withDocs.every((entry) => entry.name !== name))
			.map((name) => ({ name, slug: toSlug(name) }));
		return {
			title: section,
			entries: [...withDocs, ...withoutDocs].sort((first, second) =>
				first.name.localeCompare(second.name)
			),
		};
	});
}
