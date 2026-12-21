import type { TokenRead } from '#node-scripts/style_check_report.ts';
import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';

const VARIABLE_READ = /var\(\s*(--[\w-]+)/g;
const MS_PREFIX = '--ms-';
const UN_PREFIX = '--un-';
const MAXIMUM_CHAIN_DEPTH = 4;

type ReaderIndex = ReadonlyMap<string, readonly string[]>;

function listVariableReads(value: string): string[] {
	return Array.from(value.matchAll(VARIABLE_READ), ([, name]) => name);
}

function buildOwnerKey(
	declaration: Readonly<Pick<LibraryDeclaration, 'elementId' | 'target'>>
): string {
	return `${declaration.elementId}|${declaration.target}`;
}

/** The values the library sets on `--un-*` variables, per element and pseudo-element: a declaration reads a token through them. */
function indexUnValues(
	declarations: readonly LibraryDeclaration[]
): ReaderIndex {
	const index = new Map<string, string[]>();
	for (const declaration of declarations) {
		if (!declaration.property.startsWith(UN_PREFIX)) continue;
		const key = `${buildOwnerKey(declaration)}|${declaration.property}`;
		index.set(key, [...(index.get(key) ?? []), declaration.value]);
	}
	return index;
}

function collectTokens(
	value: string,
	ownerKey: string,
	unValues: ReaderIndex,
	depth: number
): string[] {
	return listVariableReads(value).flatMap((name) => {
		if (name.startsWith(MS_PREFIX)) return [name];
		if (!name.startsWith(UN_PREFIX) || depth >= MAXIMUM_CHAIN_DEPTH) return [];
		return (unValues.get(`${ownerKey}|${name}`) ?? []).flatMap((chained) =>
			collectTokens(chained, ownerKey, unValues, depth + 1)
		);
	});
}

/**
 * The manifest tokens each declaration reads, directly or through an
 * `--un-*` variable another declaration of the same element sets, with the
 * slot of the element: the raw material of the token to slot to property map.
 */
export function listTokenReads(
	declarations: readonly LibraryDeclaration[],
	readSlot: (elementId: number) => string
): TokenRead[] {
	const unValues = indexUnValues(declarations);
	const reads = new Map<string, TokenRead>();
	for (const declaration of declarations) {
		const tokens = collectTokens(
			declaration.value,
			buildOwnerKey(declaration),
			unValues,
			0
		);
		for (const token of tokens) {
			const read: TokenRead = [
				readSlot(declaration.elementId),
				declaration.property,
				token,
			];
			reads.set(read.join('|'), read);
		}
	}
	return Array.from(reads.values());
}
