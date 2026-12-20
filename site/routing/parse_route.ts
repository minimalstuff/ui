export type Route =
	| { readonly kind: 'home' }
	| { readonly kind: 'component'; readonly slug: string }
	| { readonly kind: 'unknown' };

const COMPONENT_PATH = /^components\/([a-z0-9-]+)\/?$/;

/** The page a path asks for, under the base the site is served from. */
export function parseRoute(pathname: string, base: string): Route {
	if (!pathname.startsWith(base)) return { kind: 'unknown' };
	const path = pathname.slice(base.length);
	if (path === '' || path === 'index.html') return { kind: 'home' };
	const component = COMPONENT_PATH.exec(path);
	return component
		? { kind: 'component', slug: component[1] }
		: { kind: 'unknown' };
}

export function buildComponentPath(slug: string, base: string): string {
	return `${base}components/${slug}`;
}
