import ts from '@typescript/typescript6';

function readAliasLiterals(
	node: ts.TypeReferenceNode,
	checker: ts.TypeChecker
): readonly string[] {
	const symbol = checker.getSymbolAtLocation(node.typeName);
	if (!symbol) return [];
	const isImport = (symbol.flags & ts.SymbolFlags.Alias) !== 0;
	const target = isImport ? checker.getAliasedSymbol(symbol) : symbol;
	const alias = target.declarations?.find(ts.isTypeAliasDeclaration);
	return alias ? readLiterals(alias.type, checker) : [];
}

function readLiterals(
	node: ts.TypeNode,
	checker: ts.TypeChecker
): readonly string[] {
	if (ts.isUnionTypeNode(node)) {
		return node.types.flatMap((member) => readLiterals(member, checker));
	}
	if (ts.isLiteralTypeNode(node)) return [node.getText()];
	if (ts.isTypeReferenceNode(node)) return readAliasLiterals(node, checker);
	return [];
}

/** The literals of a property in the order its declaration writes them, which the type checker does not keep. */
export function readDeclaredLiterals(
	declaration: ts.Declaration,
	checker: ts.TypeChecker
): readonly string[] {
	if (!ts.isPropertySignature(declaration) || !declaration.type) return [];
	return readLiterals(declaration.type, checker);
}
