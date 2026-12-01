import { expect, test } from 'vitest';

import { findDeriveStylesheetProblems } from '#node-scripts/find_derive_stylesheet_problems.ts';
import { buildDeriveStylesheet } from '#theme/derive/build_derive_stylesheet.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type { ColorToken } from '#theme/token_types.ts';

const COLOR_TOKENS: readonly ColorToken[] = TOKEN_MANIFEST.filter(
	(token) => token.type === 'color'
);
const STYLESHEET = buildDeriveStylesheet(TOKEN_MANIFEST);

function findProblems(css: string): readonly string[] {
	return findDeriveStylesheetProblems(css, COLOR_TOKENS);
}

test('should find nothing wrong with the stylesheet the manifest generates', () => {
	expect(findProblems(STYLESHEET)).toEqual([]);
});

test('should accept the quotes and spaces a minifier drops', () => {
	const minified = STYLESHEET.replaceAll("'", '').replaceAll('\n', '');

	expect(findProblems(minified)).toEqual([]);
});

test('should report a derived token dropped from the local rule of its group', () => {
	const css = STYLESHEET.replace(/--ms-color-primary-hover:[^;]*;\n/, '');

	expect(findProblems(css)).toEqual([
		':where([data-ms-theme~=primary]) is missing --ms-color-primary-hover',
	]);
});

test('should report a derived source missing from the root rule', () => {
	const css = STYLESHEET.replace(/--ms-dark-color-danger-soft:[^;]*;\n/, '');

	expect(findProblems(css)).toEqual([
		'html is missing --ms-dark-color-danger-soft',
	]);
});

test('should report a custom property that is not a colour token', () => {
	const css = STYLESHEET.replace(
		'--ms-light-color-ink-muted:',
		'--ms-light-color-ink-mutd:'
	);

	expect(findProblems(css)).toContain(
		'html declares --ms-light-color-ink-mutd, which no derived colour token owns there'
	);
});

test('should report a read of a name that is not a colour token', () => {
	const css = STYLESHEET.replace(
		'var(--ms-light-color-ink)',
		'var(--ms-light-color-inkk)'
	);

	expect(findProblems(css)).toContain(
		'html reads --ms-light-color-inkk, which is not a colour token'
	);
});

test('should report a stylesheet without the supports guard', () => {
	const css = STYLESHEET.replace('@supports', '@media');

	expect(findProblems(css)).toHaveLength(1);
});

test('should report a rule that is not the root rule or a group rule', () => {
	const css = STYLESHEET.replace('\n}', '\n}\n.ms-button{color:red}');

	expect(findProblems(css)).toEqual([
		'derive.css has a rule that is not expected here: .ms-button',
	]);
});
