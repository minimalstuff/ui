import { describe, expect, it } from 'vitest';

import { buildComponentPath, parseRoute } from '#site/routing/parse_route.ts';

describe('parseRoute', () => {
	it.each([
		['/ui/', { kind: 'page', id: 'overview' }],
		['/ui/index.html', { kind: 'page', id: 'overview' }],
		['/ui/changelog', { kind: 'page', id: 'changelog' }],
		['/ui/tokens/', { kind: 'page', id: 'tokens' }],
		['/ui/theme-generator', { kind: 'page', id: 'theme-generator' }],
		['/ui/principles', { kind: 'page', id: 'principles' }],
		['/ui/components/button', { kind: 'component', slug: 'button' }],
		['/ui/components/button/', { kind: 'component', slug: 'button' }],
		['/ui/components/button/more', { kind: 'unknown' }],
		['/elsewhere/components/button', { kind: 'unknown' }],
	])('should read %s under the base /ui/', (pathname, route) => {
		expect(parseRoute(pathname, '/ui/')).toEqual(route);
	});

	it('should read back the path it builds', () => {
		const path = buildComponentPath('confirm-modal', '/next/');

		expect(parseRoute(path, '/next/')).toEqual({
			kind: 'component',
			slug: 'confirm-modal',
		});
	});
});
