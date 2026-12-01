import { isThemeGroup } from '#theme/derive/is_theme_group.ts';
import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import { UngroupedDerivedTokenError } from '#theme/derive/ungrouped_derived_token_error.ts';
import type { ColorMode } from '#theme/token_names.ts';
import type { ColorToken, DerivedColorToken } from '#theme/token_types.ts';
import type { UIThemeGroup } from '#types/theme_group';

function findGroupOfBase(tokenName: string): UIThemeGroup | undefined {
	const entry = Object.entries(THEME_GROUP_BASES).find(
		([, baseName]) => baseName === tokenName
	);
	if (entry === undefined) return undefined;
	return isThemeGroup(entry[0]) ? entry[0] : undefined;
}

/**
 * The group a derived colour belongs to in a mode: the group of the base
 * colour at the end of its chain of sources. The colour it is mixed into (the
 * surface under a light tint) does not count, only what it is read from.
 */
export function findDerivedGroup(
	token: Readonly<DerivedColorToken>,
	mode: ColorMode,
	colorTokens: readonly ColorToken[]
): UIThemeGroup {
	const { source } = token.derivation[mode];
	const sourceGroup = findGroupOfBase(source);
	if (sourceGroup !== undefined) return sourceGroup;
	const sourceToken = colorTokens.find(({ name }) => name === source);
	if (sourceToken?.origin !== 'derived') {
		throw new UngroupedDerivedTokenError(token.name, mode);
	}
	return findDerivedGroup(sourceToken, mode, colorTokens);
}
