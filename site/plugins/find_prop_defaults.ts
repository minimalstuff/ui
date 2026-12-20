import ts from '@typescript/typescript6';
import path from 'node:path';

export class ConflictingPropDefaultsError extends Error {
	readonly code = 'E_CONFLICTING_PROP_DEFAULTS';

	constructor(propName: string, values: readonly string[]) {
		super(`Prop ${propName} has several defaults: ${values.join(', ')}`);
	}
}

function mentions(node: ts.Node, name: string): boolean {
	if (ts.isIdentifier(node) && node.text === name) return true;
	return ts.forEachChild(node, (child) => mentions(child, name)) ?? false;
}

function findPatterns(
	body: ts.Node,
	parameterName: string
): ts.ObjectBindingPattern[] {
	const patterns: ts.ObjectBindingPattern[] = [];
	const visit = (node: ts.Node) => {
		if (
			ts.isVariableDeclaration(node) &&
			ts.isObjectBindingPattern(node.name) &&
			node.initializer &&
			mentions(node.initializer, parameterName)
		) {
			patterns.push(node.name);
		}
		ts.forEachChild(node, visit);
	};
	visit(body);
	return patterns;
}

/** The destructurings of the first parameter of a function that takes the props. */
function findPropPatterns(
	declaration: ts.FunctionDeclaration,
	propsType: ts.Type,
	checker: ts.TypeChecker
): ts.ObjectBindingPattern[] {
	const [parameter] = declaration.parameters;
	if (!parameter || !declaration.body) return [];
	const parameterType = checker.getTypeAtLocation(parameter);
	if (!checker.isTypeAssignableTo(parameterType, propsType)) return [];
	if (ts.isObjectBindingPattern(parameter.name)) return [parameter.name];
	return findPatterns(declaration.body, parameter.name.getText());
}

function readDefaults(
	pattern: ts.ObjectBindingPattern
): readonly (readonly [string, string])[] {
	return pattern.elements.flatMap((element) => {
		if (!element.initializer) return [];
		const propName = (element.propertyName ?? element.name).getText();
		return [[propName, element.initializer.getText()] as const];
	});
}

/**
 * The defaults the component applies, read from the destructuring of its props
 * in the files of its folder, so the docs cannot drift from the code.
 */
export function findPropDefaults(
	program: ts.Program,
	componentDirectory: string,
	propsType: ts.Type
): ReadonlyMap<string, string> {
	const checker = program.getTypeChecker();
	const defaults = new Map<string, string>();
	const sourceFiles = program
		.getSourceFiles()
		.filter(({ fileName }) => path.dirname(fileName) === componentDirectory);
	const entries = sourceFiles.flatMap((sourceFile) =>
		sourceFile.statements
			.filter(ts.isFunctionDeclaration)
			.flatMap((declaration) =>
				findPropPatterns(declaration, propsType, checker)
			)
			.flatMap(readDefaults)
	);
	for (const [propName, value] of entries) {
		const known = defaults.get(propName);
		if (known !== undefined && known !== value) {
			throw new ConflictingPropDefaultsError(propName, [known, value]);
		}
		defaults.set(propName, value);
	}
	return defaults;
}
