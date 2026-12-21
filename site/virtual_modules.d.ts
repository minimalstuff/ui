declare module 'virtual:ms-docs-data' {
	import type { ComponentDocsData } from '#site/plugins/docs_data_types.ts';

	export const docsData: Readonly<Record<string, ComponentDocsData>>;
}

declare module 'virtual:ms-changelog' {
	import type { ChangelogRelease } from '#site/changelog/parse_changelog.ts';

	export const releases: readonly ChangelogRelease[];
}

declare module 'virtual:ms-theme-sheets' {
	export const deriveSheet: string;
	export const probeSheet: string;
	export const exampleThemes: Readonly<Record<string, string>>;
}

declare module 'virtual:ms-theme-reference' {
	import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

	export const themeReference: ThemeReference;
}

interface ImportMetaEnv {
	/** The version of the library the site documents. */
	readonly SITE_VERSION: string;
	readonly SITE_CHANNEL: 'stable' | 'next';
}
