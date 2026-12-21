import { toSlug } from '#site/registry/build_navigation.ts';
import { buildComponentPath } from '#site/routing/parse_route.ts';

const CODE_NAME = /^<?([A-Z][A-Za-z0-9]*)(?:\s[^>]*)?\/?>?$/;

/** The page of the component a backticked span names (`Button` or `<Button>`), when the site has one. */
export function findComponentPath(
	code: string,
	componentNames: ReadonlySet<string>,
	base: string
): string | undefined {
	const name = CODE_NAME.exec(code)?.[1];
	if (!name || !componentNames.has(name)) return undefined;
	return buildComponentPath(toSlug(name), base);
}
