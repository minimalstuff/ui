import ts from '@typescript/typescript6';
import path from 'node:path';

import type { ComponentProp } from '#site/plugins/docs_data_types.ts';
import { findPropDefaults } from '#site/plugins/find_prop_defaults.ts';
import { printPropType } from '#site/plugins/print_prop_type.ts';
import { readDeclaredLiterals } from '#site/plugins/read_declared_literals.ts';

export class PropsTypeNotFoundError extends Error {
	readonly code = 'E_PROPS_TYPE_NOT_FOUND';

	constructor(componentFile: string, typeName: string) {
		super(`${componentFile} does not export ${typeName}`);
	}
}

type OwnProperty = {
	readonly symbol: ts.Symbol;
	readonly declarations: readonly ts.Declaration[];
};

function findPropsType(
	program: ts.Program,
	componentFile: string,
	typeName: string
): ts.Type {
	const checker = program.getTypeChecker();
	const sourceFile = program.getSourceFile(componentFile);
	const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
	const exported =
		moduleSymbol &&
		checker
			.getExportsOfModule(moduleSymbol)
			.find((symbol) => symbol.name === typeName);
	if (!exported) {
		throw new PropsTypeNotFoundError(componentFile, typeName);
	}
	const isAlias = (exported.flags & ts.SymbolFlags.Alias) !== 0;
	return checker.getDeclaredTypeOfSymbol(
		isAlias ? checker.getAliasedSymbol(exported) : exported
	);
}

/** The properties a library source declares, by name, across the branches of a union. */
function groupOwnProperties(
	propsType: ts.Type,
	sourceDirectory: string,
	checker: ts.TypeChecker
): ReadonlyMap<string, readonly OwnProperty[]> {
	const members = propsType.isUnion() ? propsType.types : [propsType];
	const properties = new Map<string, OwnProperty[]>();
	for (const symbol of members.flatMap((member) =>
		checker.getPropertiesOfType(member)
	)) {
		const declarations = (symbol.declarations ?? []).filter((declaration) =>
			declaration.getSourceFile().fileName.startsWith(sourceDirectory)
		);
		if (declarations.length === 0) continue;
		const known = properties.get(symbol.name) ?? [];
		properties.set(symbol.name, [...known, { symbol, declarations }]);
	}
	return properties;
}

function readComment(declaration: ts.Declaration): readonly string[] {
	return ts
		.getJSDocCommentsAndTags(declaration)
		.filter(ts.isJSDoc)
		.flatMap((doc) => ts.getTextOfJSDocComment(doc.comment) ?? []);
}

function describeProp(
	name: string,
	properties: readonly OwnProperty[],
	checker: ts.TypeChecker
): ComponentProp {
	const types = properties.map(({ symbol }) => checker.getTypeOfSymbol(symbol));
	const comments = properties.flatMap(({ declarations }) =>
		declarations.flatMap(readComment)
	);
	return {
		name,
		type: printPropType(
			types,
			checker,
			properties.flatMap(({ declarations }) =>
				declarations.flatMap((declaration) =>
					readDeclaredLiterals(declaration, checker)
				)
			)
		),
		description: [...new Set(comments)].join('\n\n'),
		isRequired: properties.every(
			({ symbol }) => (symbol.flags & ts.SymbolFlags.Optional) === 0
		),
	};
}

/**
 * The props the library declares for a component (the native attributes it
 * inherits are left out), with their type, JSDoc and default.
 */
export function extractComponentProps(
	program: ts.Program,
	rootDirectory: string,
	componentFile: string,
	typeName: string
): ComponentProp[] {
	const checker = program.getTypeChecker();
	const propsType = findPropsType(program, componentFile, typeName);
	const sourceDirectory = `${path.join(rootDirectory, 'src')}${path.sep}`;
	const defaults = findPropDefaults(
		program,
		path.dirname(componentFile),
		propsType
	);
	const properties = groupOwnProperties(propsType, sourceDirectory, checker);
	return Array.from(properties, ([name, own]) => {
		const prop = describeProp(name, own, checker);
		const defaultValue = defaults.get(name);
		return defaultValue === undefined ? prop : { ...prop, defaultValue };
	});
}
