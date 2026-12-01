import { expect, test } from 'vitest';

import { ICON_DEFINITIONS } from '#theme/icon_definitions.ts';
import { ICON_TOKENS } from '#theme/icon_tokens.ts';

const MDI_CHECK_PATH = 'M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z';
const MDI_CHECK_IMAGE =
	"url(\"data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http://www.w3.org/2000/svg' %3E%3Cpath fill='currentColor' d='M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z'/%3E%3C/svg%3E\")";

function findIconToken(key: string): string {
	const token = ICON_TOKENS.find(({ name }) => name === `--ms-icon-${key}`);
	if (!token) throw new Error(`No icon token ${key}.`);
	return token.value;
}

test('should declare one --ms-icon-<key> token per icon of the table', () => {
	expect(ICON_TOKENS.map(({ name }) => name)).toEqual(
		ICON_DEFINITIONS.map(({ key }) => `--ms-icon-${key}`)
	);
});

test.each(ICON_TOKENS.map(({ name, value }) => [name, value]))(
	'should write %s as a whole data-URI image drawn with currentColor',
	(_name, value) => {
		expect(value).toMatch(/^url\("data:image\/svg\+xml;utf8,%3Csvg /);
		expect(value).toContain('currentColor');
		expect(value.slice(5, -2)).not.toContain('"');
	}
);

test('should generate the check icon byte for byte as the former ms-i-mdi-check class did', () => {
	expect(findIconToken('check')).toBe(MDI_CHECK_IMAGE);
	expect(findIconToken('check')).toContain(MDI_CHECK_PATH);
});

test('should draw the checkbox and the select chevron from the strokes of the former inline SVGs', () => {
	expect(findIconToken('checkbox-check')).toContain("points='2 6 5 9 10 3'");
	expect(findIconToken('checkbox-indeterminate')).toContain("x1='2.5'");
	expect(findIconToken('select-chevron')).toContain("d='M6 8l4 4 4-4'");
});
