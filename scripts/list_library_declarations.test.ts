import { describe, expect, test } from 'vitest';

import { listLibraryDeclarations } from '#node-scripts/list_library_declarations.ts';
import type {
	CdpProperty,
	CdpRuleMatch,
} from '#node-scripts/matched_styles_types.ts';

const LIBRARY_SHEET = 'library';
const APP_SHEET = 'app';

function authored(
	name: string,
	value: string,
	longhands?: readonly string[]
): CdpProperty {
	return {
		name,
		value,
		text: `${name}:${value};`,
		longhandProperties: longhands?.map((longhand) => ({ name: longhand })),
	};
}

function buildMatch(
	styleSheetId: string,
	selector: string,
	properties: readonly CdpProperty[]
): CdpRuleMatch {
	return {
		matchingSelectors: [0],
		rule: {
			styleSheetId,
			origin: 'regular',
			selectorList: { selectors: [{ text: selector }] },
			style: { cssProperties: properties },
		},
	};
}

function listFor(matches: readonly CdpRuleMatch[]) {
	return listLibraryDeclarations(
		0,
		{ matchedCSSRules: matches },
		new Set([LIBRARY_SHEET])
	);
}

describe('listLibraryDeclarations', () => {
	test('should list only the declarations of the library stylesheet', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.ms-a', [authored('color', 'var(--x)')]),
			buildMatch(APP_SHEET, '.app', [authored('color', 'red')]),
		]);

		expect(declarations.map(({ selector }) => selector)).toEqual(['.ms-a']);
	});

	test('should leave out a rule of the reset', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, 'button', [authored('color', 'inherit')]),
		]);

		expect(declarations).toEqual([]);
	});

	test('should let a more specific rule of the library win over a later one', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.focus\\:ms-b:focus', [
				authored('color', 'transparent'),
			]),
			buildMatch(LIBRARY_SHEET, '.ms-a', [authored('color', 'var(--x)')]),
		]);

		expect(
			declarations.map(({ selector, isWinner }) => [selector, isWinner])
		).toEqual([
			['.focus\\:ms-b:focus', true],
			['.ms-a', false],
		]);
	});

	test('should let an app rule win and then report no winner of the library', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.ms-a', [authored('color', 'var(--x)')]),
			buildMatch(APP_SHEET, '.app.app', [authored('color', 'red')]),
		]);

		expect(declarations.map(({ isWinner }) => isWinner)).toEqual([false]);
	});

	test('should make a shorthand compete with the longhands of another rule', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.ms-a', [
				authored('border-color', 'var(--x)'),
			]),
			buildMatch(LIBRARY_SHEET, '.ms-b.ms-b', [
				authored('border-top-color', 'var(--y)'),
			]),
		]);

		expect(
			declarations.map(({ selector, isWinner }) => [selector, isWinner])
		).toEqual([
			['.ms-a', true],
			['.ms-b.ms-b', true],
		]);
	});

	test('should ignore the expansion the browser appends after the written declarations', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.ms-a', [
				authored('padding', '0', ['padding-top']),
				{ name: 'padding-top', value: '0px' },
			]),
		]);

		expect(declarations.map(({ property }) => property)).toEqual(['padding']);
	});

	test('should keep a custom property the browser flags as not parsed because of !important', () => {
		const declarations = listFor([
			buildMatch(LIBRARY_SHEET, '.ms-a', [authored('--un-shadow', 'var(--x)')]),
			buildMatch(APP_SHEET, '.app', [
				{
					name: '--un-shadow',
					value: '0 0 red !important',
					text: '--un-shadow:0 0 red !important;',
					important: true,
					parsedOk: false,
				},
			]),
		]);

		expect(declarations.map(({ isWinner }) => isWinner)).toEqual([false]);
	});
});
