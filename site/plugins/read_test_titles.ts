import ts from '@typescript/typescript6';

import type { TestGroup } from '#site/plugins/docs_data_types.ts';

const TEST_FUNCTIONS = new Set(['it', 'test']);
const GROUP_FUNCTION = 'describe';

/** `test` for `test(...)`, `test.each([...])(...)` and `test.skip(...)`. */
function readCalleeName(expression: ts.Expression): string | undefined {
	if (ts.isIdentifier(expression)) return expression.text;
	if (ts.isPropertyAccessExpression(expression)) {
		return readCalleeName(expression.expression);
	}
	if (ts.isCallExpression(expression)) {
		return readCalleeName(expression.expression);
	}
	return undefined;
}

function readTitle(call: ts.CallExpression): string | undefined {
	const [title] = call.arguments;
	return title && ts.isStringLiteralLike(title) ? title.text : undefined;
}

/** The test titles of a test file, grouped by their nearest `describe`. */
export function readTestTitles(sourceText: string): TestGroup[] {
	const sourceFile = ts.createSourceFile(
		'component.test.tsx',
		sourceText,
		ts.ScriptTarget.Latest,
		true,
		ts.ScriptKind.TSX
	);
	const groups = new Map<string, string[]>();
	const visit = (node: ts.Node, group: string) => {
		let childGroup = group;
		if (ts.isCallExpression(node)) {
			const callee = readCalleeName(node.expression);
			const title = readTitle(node);
			if (title !== undefined && callee === GROUP_FUNCTION) {
				childGroup = title;
			}
			if (title !== undefined && TEST_FUNCTIONS.has(callee ?? '')) {
				groups.set(group, [...(groups.get(group) ?? []), title]);
			}
		}
		ts.forEachChild(node, (child) => visit(child, childGroup));
	};
	visit(sourceFile, '');
	return Array.from(groups, ([title, tests]) => ({ title, tests }));
}
