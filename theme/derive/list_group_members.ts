import { findDerivedGroup } from '#theme/derive/find_derived_group.ts';
import { isThemeGroup } from '#theme/derive/is_theme_group.ts';
import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import { UngroupedDerivedTokenError } from '#theme/derive/ungrouped_derived_token_error.ts';
import type { ColorToken, DerivedColorToken } from '#theme/token_types.ts';
import type { UIThemeGroup } from '#types/theme_group';

function isDerived(token: ColorToken): token is DerivedColorToken {
	return token.origin === 'derived';
}

/**
 * The derived colour tokens of each group, in manifest order. A token that
 * is in a different group in light and in dark mode, or in none, is a mistake
 * in its derivation and throws.
 */
export function listGroupMembers(
	colorTokens: readonly ColorToken[]
): ReadonlyMap<UIThemeGroup, readonly DerivedColorToken[]> {
	const members = new Map<UIThemeGroup, DerivedColorToken[]>(
		Object.keys(THEME_GROUP_BASES)
			.filter(isThemeGroup)
			.map((group): [UIThemeGroup, DerivedColorToken[]] => [group, []])
	);
	for (const token of colorTokens.filter(isDerived)) {
		const lightGroup = findDerivedGroup(token, 'light', colorTokens);
		const darkGroup = findDerivedGroup(token, 'dark', colorTokens);
		if (lightGroup !== darkGroup) {
			throw new UngroupedDerivedTokenError(token.name, 'both');
		}
		members.get(lightGroup)?.push(token);
	}
	return members;
}
