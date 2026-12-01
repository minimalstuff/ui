import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';

import {
	MINIMUM_RATIOS,
	measureThemeContrast,
	type ContrastPair,
} from '#storybook/themes/measure_theme_contrast.ts';
import { parseThemeSheet } from '#storybook/themes/parse_theme_sheet.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';

const THEME_NAMES = ['warm', 'compact'] as const;
const MODES: readonly ColorMode[] = ['light', 'dark'];
const THEMES_DIRECTORY = path.join(import.meta.dirname);

function readSheet(name: string) {
	return parseThemeSheet(
		readFileSync(path.join(THEMES_DIRECTORY, `${name}.css`), 'utf8')
	);
}

function readDeclarations(name: string): Map<string, string> {
	return new Map(
		readSheet(name).flatMap(({ declarations }) =>
			declarations.map(({ name: property, value }) => [property, value])
		)
	);
}

function listWeakPairs(
	pairs: readonly ContrastPair[],
	mode: ColorMode
): string[] {
	return pairs
		.filter(({ type, ratio }) => ratio < MINIMUM_RATIOS[type])
		.map(
			({ foreground, background, ratio }) =>
				`${mode}: ${foreground} on ${background} is ${ratio.toFixed(2)}`
		);
}

function listSettableNames(): Set<string> {
	const names = new Set<string>();
	for (const token of TOKEN_MANIFEST) {
		if (token.kind === 'contract' || token.kind === 'hook') {
			names.add(token.name);
		}
		if (token.type === 'color' || token.type === 'mode-value') {
			MODES.forEach((mode) => names.add(getModeSourceName(token.name, mode)));
		}
	}
	return names;
}

describe.each(THEME_NAMES)('example theme %s', (themeName) => {
	test('should only write rules on :root', () => {
		const rules = readSheet(themeName);

		expect(rules.map(({ selector }) => selector)).toEqual([':root']);
	});

	test('should only set the sources of tokens that depend on the mode, never the resolved token', () => {
		const resolvedColors = TOKEN_MANIFEST.filter(
			({ type }) => type === 'color' || type === 'mode-value'
		).map(({ name }) => name);
		const declared = [...readDeclarations(themeName).keys()];

		expect(declared.filter((name) => resolvedColors.includes(name))).toEqual(
			[]
		);
	});

	test('should only set tokens and hooks the contract has', () => {
		const settable = listSettableNames();
		const declared = [...readDeclarations(themeName).keys()];

		expect(declared.filter((name) => !settable.has(name))).toEqual([]);
	});

	test('should set every base colour in both modes', () => {
		const declarations = readDeclarations(themeName);
		const missing = TOKEN_MANIFEST.flatMap((token) =>
			token.type === 'color' && token.origin === 'base'
				? MODES.map((mode) => getModeSourceName(token.name, mode))
				: []
		).filter((source) => !declarations.has(source));

		expect(missing).toEqual([]);
	});

	test('should not set a derived colour, which derive.css computes', () => {
		const declarations = readDeclarations(themeName);
		const handSet = TOKEN_MANIFEST.flatMap((token) =>
			token.type === 'color' && token.origin === 'derived'
				? MODES.map((mode) => getModeSourceName(token.name, mode))
				: []
		).filter((source) => declarations.has(source));

		expect(handSet).toEqual([]);
	});

	test.each(MODES)(
		'should give every text and state pair its minimum contrast in %s mode',
		(mode) => {
			const pairs = measureThemeContrast(readDeclarations(themeName), mode);

			expect(listWeakPairs(pairs, mode)).toEqual([]);
		}
	);
});
