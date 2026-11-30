import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { colorTokenName } from '#theme/token_names.ts';
import type { Token } from '#theme/token_types.ts';

const COLOR_NAME_PREFIX_LENGTH = colorTokenName('').length;

function toGenericColorName(tokenName: string): string {
	return `--colors-${tokenName.slice(COLOR_NAME_PREFIX_LENGTH)}`;
}

function listGenericNames(token: Token): readonly [string, string][] {
	if (token.type === 'color') {
		return [[toGenericColorName(token.name), token.name]];
	}
	if (token.type === 'value' && token.genericName !== undefined) {
		return [[token.genericName, token.name]];
	}
	return [];
}

function buildGenericVariableNames(
	tokens: readonly Token[]
): ReadonlyMap<string, string> {
	const genericNames = new Map<string, string>();
	for (const [genericName, tokenName] of tokens.flatMap(listGenericNames)) {
		if (genericNames.has(genericName)) {
			throw new Error(`Two tokens replace the variable ${genericName}.`);
		}
		genericNames.set(genericName, tokenName);
	}
	return genericNames;
}

/** Every variable presetWind4 emits that the manifest renames, and its name in the contract. */
export const GENERIC_VARIABLE_NAMES: ReadonlyMap<string, string> =
	buildGenericVariableNames(TOKEN_MANIFEST);
