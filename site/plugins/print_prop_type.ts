import ts from '@typescript/typescript6';

function listConstituents(type: ts.Type): readonly ts.Type[] {
	return type.isUnion() ? type.types : [type];
}

function isDefined(type: ts.Type): boolean {
	return (type.flags & ts.TypeFlags.Undefined) === 0;
}

function isPlainLiteral(type: ts.Type): boolean {
	return (
		type.isStringLiteral() ||
		type.isNumberLiteral() ||
		(type.flags & ts.TypeFlags.BooleanLiteral) !== 0
	);
}

function printLiteral(type: ts.Type, checker: ts.TypeChecker): string {
	if (type.isStringLiteral()) return `'${type.value}'`;
	return checker.typeToString(type);
}

function printNamedType(type: ts.Type, checker: ts.TypeChecker): string {
	return checker
		.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation)
		.replace(/ \| undefined$/, '');
}

function byDeclaredOrder(declaredOrder: readonly string[]) {
	return (first: string, second: string) =>
		declaredOrder.indexOf(first) - declaredOrder.indexOf(second);
}

/**
 * The type of a prop as a reader writes it: literal unions spelled out, the
 * `undefined` of an optional prop left to the table.
 */
export function printPropType(
	types: readonly ts.Type[],
	checker: ts.TypeChecker,
	declaredOrder: readonly string[] = []
): string {
	const constituents = types.flatMap(listConstituents).filter(isDefined);
	if (!constituents.every(isPlainLiteral)) {
		return [
			...new Set(types.map((type) => printNamedType(type, checker))),
		].join(' | ');
	}
	const printed = [
		...new Set(constituents.map((type) => printLiteral(type, checker))),
	].sort(byDeclaredOrder(declaredOrder));
	const isBoolean = printed.every(
		(value) => value === 'true' || value === 'false'
	);
	return isBoolean ? 'boolean' : printed.join(' | ');
}
