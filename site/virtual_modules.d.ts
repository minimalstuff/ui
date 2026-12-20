declare module 'virtual:ms-docs-data' {
	import type { ComponentDocsData } from '#site/plugins/docs_data_types.ts';

	export const docsData: Readonly<Record<string, ComponentDocsData>>;
}

interface ImportMetaEnv {
	/** The version of the library the site documents. */
	readonly SITE_VERSION: string;
	readonly SITE_CHANNEL: 'stable' | 'next';
}
