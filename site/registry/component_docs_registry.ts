import type { RegisteredDocs } from '#site/docs_format.ts';

const DOCS_MODULES = import.meta.glob<Record<string, RegisteredDocs>>(
	'../../src/components/**/*.docs.tsx',
	{ eager: true }
);

/** Every `*.docs.tsx` of the library, found by file name. */
export const COMPONENT_DOCS: readonly RegisteredDocs[] = Object.values(
	DOCS_MODULES
).flatMap((module) => Object.values(module));
