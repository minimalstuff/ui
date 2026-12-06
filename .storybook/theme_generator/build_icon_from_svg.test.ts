import { describe, expect, test } from 'vitest';

import {
	buildIconFromSvg,
	InvalidIconSvgError,
} from '#storybook/theme_generator/build_icon_from_svg.ts';

const STAR =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" fill="currentColor"/></svg>';

describe('buildIconFromSvg', () => {
	test('should build a data url that keeps the viewBox and the body', () => {
		const image = buildIconFromSvg(STAR);

		expect(image).toMatch(/^url\("data:image\/svg\+xml;utf8,/);
		expect(image).toContain("viewBox='0 0 24 24'");
		expect(image).toContain('currentColor');
	});

	test('should refuse a markup without a viewBox', () => {
		expect(() => buildIconFromSvg('<svg><path d="M0 0"/></svg>')).toThrow(
			InvalidIconSvgError
		);
	});

	test('should refuse text that is not an svg', () => {
		expect(() => buildIconFromSvg('hello')).toThrow(InvalidIconSvgError);
	});

	test('should refuse a script in the markup', () => {
		expect(() =>
			buildIconFromSvg('<svg viewBox="0 0 8 8"><script>x()</script></svg>')
		).toThrow(InvalidIconSvgError);
	});
});
