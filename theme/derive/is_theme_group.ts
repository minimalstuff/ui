import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import type { UIThemeGroup } from '#types/theme_group';

export function isThemeGroup(value: string): value is UIThemeGroup {
	return Object.hasOwn(THEME_GROUP_BASES, value);
}
