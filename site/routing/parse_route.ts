import { SITE_PAGES, type SitePageId } from '#site/routing/site_pages.ts';

export type Route =
	| { readonly kind: 'page'; readonly id: SitePageId }
	| { readonly kind: 'component'; readonly slug: string }
	| { readonly kind: 'unknown' };

const COMPONENT_PATH = /^components\/([a-z0-9-]+)\/?$/;
const INDEX_FILE = 'index.html';

function findPageId(path: string): SitePageId | undefined {
	const trimmed = path.replace(/\/$/, '');
	const normalized = trimmed === INDEX_FILE ? '' : trimmed;
	return SITE_PAGES.find((page) => page.path === normalized)?.id;
}

/** The page a path asks for, under the base the site is served from. */
export function parseRoute(pathname: string, base: string): Route {
	if (!pathname.startsWith(base)) return { kind: 'unknown' };
	const path = pathname.slice(base.length);
	const pageId = findPageId(path);
	if (pageId) return { kind: 'page', id: pageId };
	const component = COMPONENT_PATH.exec(path);
	return component
		? { kind: 'component', slug: component[1] }
		: { kind: 'unknown' };
}

export function buildComponentPath(slug: string, base: string): string {
	return `${base}components/${slug}`;
}

export function buildPagePath(path: string, base: string): string {
	return `${base}${path}`;
}
