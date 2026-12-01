import { colorTokenName } from '#theme/token_names.ts';
import type { UIThemeGroup } from '#types/theme_group';

/**
 * The base colour token each group of `derive.css` is named after: a group
 * recomputes every token derived from its base, directly or through another
 * derived token. Typed on `UIThemeGroup`, so the names an app can write in
 * `data-ms-theme` and the groups the stylesheet has cannot drift apart.
 */
export const THEME_GROUP_BASES: Readonly<Record<UIThemeGroup, string>> = {
	primary: colorTokenName('primary'),
	neutral: colorTokenName('neutral'),
	info: colorTokenName('info'),
	danger: colorTokenName('danger'),
	success: colorTokenName('success'),
	warning: colorTokenName('warning'),
	ink: colorTokenName('ink'),
	border: colorTokenName('border'),
	surface: colorTokenName('surface'),
	selected: colorTokenName('selected'),
};
