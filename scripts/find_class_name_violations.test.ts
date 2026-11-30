import { expect, test } from 'vitest';

import type { ClassNameDetector } from '#scripts/create_class_name_detector';
import { findClassNameViolations } from '#scripts/find_class_name_violations';

const FILE_PATH = 'src/components/example/example.tsx';

function buildDetector(
	generatedTokens: readonly string[],
	unprefixedUtilities: readonly string[] = []
): ClassNameDetector {
	const generated = new Set(generatedTokens);
	const utilities = new Set([...generatedTokens, ...unprefixedUtilities]);
	return {
		isGenerated: async (token) => generated.has(token),
		isUtility: async (token) => utilities.has(token),
		isGeneratedByDefaultWind4: async (token) =>
			unprefixedUtilities.includes(token),
	};
}

test('should accept a class string made of generated prefixed utilities', async () => {
	const detector = buildDetector(['ms-p-2', 'ms-flex']);

	expect(
		await findClassNameViolations(
			`const a = 'ms-p-2 ms-flex';`,
			FILE_PATH,
			detector
		)
	).toEqual([]);
});

test('should report every unprefixed token of a class string, with its line', async () => {
	const detector = buildDetector(['ms-flex'], ['p-2']);
	const source = `const a = 1;\nconst b = 'ms-flex p-2';`;

	expect(await findClassNameViolations(source, FILE_PATH, detector)).toEqual([
		{ filePath: FILE_PATH, line: 2, token: 'p-2', rule: 'unprefixed' },
	]);
});

test('should report a prefixed class the library does not generate', async () => {
	const detector = buildDetector(['ms-flex'], ['ms-bg-blue-500']);
	const source = `const a = 'ms-flex ms-typo';`;

	expect(await findClassNameViolations(source, FILE_PATH, detector)).toEqual([
		{ filePath: FILE_PATH, line: 1, token: 'ms-typo', rule: 'not-generated' },
	]);
});

test('should report a dark variant, a palette colour and an opacity modifier', async () => {
	const detector = buildDetector(['ms-flex']);
	const source = `const a = 'ms-flex dark:ms-flex ms-bg-blue-500 ms-bg-primary/50';`;

	const rules = (
		await findClassNameViolations(source, FILE_PATH, detector)
	).map((violation) => `${violation.token} ${violation.rule}`);

	expect(rules).toEqual([
		'dark:ms-flex dark-variant',
		'dark:ms-flex not-generated',
		'ms-bg-blue-500 palette-color',
		'ms-bg-blue-500 not-generated',
		'ms-bg-primary/50 opacity-modifier',
		'ms-bg-primary/50 not-generated',
	]);
});

test('should ignore a literal that has no utility in it', async () => {
	const detector = buildDetector(['ms-flex']);

	expect(
		await findClassNameViolations(
			`const label = 'Close the dialog';`,
			FILE_PATH,
			detector
		)
	).toEqual([]);
});

test('should ignore the words a template expression completes', async () => {
	const detector = buildDetector([], ['px']);
	const source = 'const a = `${width}px ${height}px`;';

	expect(await findClassNameViolations(source, FILE_PATH, detector)).toEqual(
		[]
	);
});

test('should ignore a listed literal that only looks like a class string', async () => {
	const detector = buildDetector([], ['resize']);
	const filePath = 'src/components/shared/use_dropdown_viewport_fit.ts';

	expect(
		await findClassNameViolations(
			`window.addEventListener('resize', fit);`,
			filePath,
			detector
		)
	).toEqual([]);
});
