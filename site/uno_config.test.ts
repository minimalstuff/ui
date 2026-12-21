import path from 'node:path';
import { describe, expect, it } from 'vitest';

import siteConfig from '#site/uno.config.ts';

const SITE_DIRECTORY = path.resolve(import.meta.dirname);

function isScannedBySiteConfig(filePath: string): boolean {
	const { include = [], exclude = [] } = (siteConfig.content?.pipeline ??
		{}) as { include?: RegExp[]; exclude?: RegExp[] };
	return (
		include.some((pattern) => pattern.test(filePath)) &&
		!exclude.some((pattern) => pattern.test(filePath))
	);
}

describe('site UnoCSS pipeline', () => {
	it('should scan the plain data module that holds the icon classes of the site pages', () => {
		const sitePagesPath = path.join(SITE_DIRECTORY, 'routing', 'site_pages.ts');

		expect(isScannedBySiteConfig(sitePagesPath)).toBe(true);
	});

	it('should not scan the test files of the site', () => {
		const testPath = path.join(
			SITE_DIRECTORY,
			'routing',
			'parse_route.test.ts'
		);

		expect(isScannedBySiteConfig(testPath)).toBe(false);
	});

	it('should not scan the library components that belong to the library stylesheet', () => {
		const libraryPath = path.join(
			SITE_DIRECTORY,
			'..',
			'src',
			'components',
			'button',
			'button.tsx'
		);

		expect(isScannedBySiteConfig(libraryPath)).toBe(false);
	});
});
