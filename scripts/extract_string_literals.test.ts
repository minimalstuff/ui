import { expect, test } from 'vitest';

import { extractStringLiterals } from '#scripts/extract_string_literals';

function listValues(source: string): string[] {
	return extractStringLiterals(source).map((literal) => literal.value);
}

test('should extract single, double and template literals', () => {
	expect(listValues(`a('one'); b("two"); c(\`three\`)`)).toEqual([
		'one',
		'two',
		'three',
	]);
});

test('should extract the static chunks of a template and the literals inside its expressions', () => {
	expect(
		listValues('`ms-p-2 ${isOpen ? \'ms-block\' : "ms-hidden"} ms-flex`')
	).toEqual(['ms-p-2 ', 'ms-block', 'ms-hidden', ' ms-flex']);
});

test('should skip line and block comments', () => {
	const source = `// 'ignored'\n/* "ignored" */ const x = 'kept'; // 'ignored'`;

	expect(listValues(source)).toEqual(['kept']);
});

test('should unescape a quote inside a literal', () => {
	expect(listValues(String.raw`const x = 'it\'s';`)).toEqual(["it's"]);
});

test('should report the line where each literal starts', () => {
	const source = `const a = 'one';\n\nconst b = 'two';`;

	expect(extractStringLiterals(source).map((literal) => literal.line)).toEqual([
		1, 3,
	]);
});

test('should keep a closing brace of a nested expression from ending the template early', () => {
	expect(listValues("`a ${fn({ key: 'value' })} b`")).toEqual([
		'a ',
		'value',
		' b',
	]);
});
