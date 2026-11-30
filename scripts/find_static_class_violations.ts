import { splitClassToken } from '#node-scripts/split_class_token.ts';

export type StaticClassRule =
	| 'unprefixed'
	| 'dark-variant'
	| 'palette-color'
	| 'opacity-modifier'
	| 'attribute-group-variant';

const LIBRARY_PREFIX_PATTERN = /^[!-]{0,2}ms-/;
const MODIFIER_PREFIX_PATTERN = /^[!-]{0,2}(?:ms-)?/;
const COLOR_UTILITIES =
	'bg|text|border(?:-[xytblrse])?|ring|ring-offset|outline|fill|stroke|divide|decoration|accent|caret|placeholder|shadow|from|via|to';
const PALETTE_NAMES =
	'slate|gray|zinc|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const PALETTE_COLOR_PATTERN = new RegExp(
	`^(?:${COLOR_UTILITIES})-(?:white|black|neutral-\\d{2,3}|(?:${PALETTE_NAMES})(?:-\\d{2,3})?)(?:/.+)?$`
);
const SIZE_STEPS = 'xs|sm|base|lg|[2-9]?xl';
const OPACITY_MODIFIER_PATTERN = new RegExp(
	`^(?:${COLOR_UTILITIES})-(?!(?:${SIZE_STEPS})/)[\\w-]+/(?:\\d+|\\[[^\\]]+\\])$`
);
const DARK_VARIANT = 'dark';
const ATTRIBUTE_GROUP_VARIANT = /^(?:group|peer)-(?:aria|data)-/;

/**
 * The rules a class token breaks by its spelling alone: no `ms-` prefix
 * after its variants, a `dark:` variant, a palette colour, an opacity
 * modifier, a `group-aria-*` or `group-data-*` variant (it expects the
 * unprefixed `.group` marker; `group-[[aria-...]]` expects `.ms-group`).
 * Whether the library generates it is a separate question.
 */
export function findStaticClassViolations(token: string): StaticClassRule[] {
	const { variants, utility } = splitClassToken(token);
	const bareUtility = utility.replace(MODIFIER_PREFIX_PATTERN, '');
	const violations: StaticClassRule[] = [];
	if (!LIBRARY_PREFIX_PATTERN.test(utility)) violations.push('unprefixed');
	if (variants.includes(DARK_VARIANT)) violations.push('dark-variant');
	if (PALETTE_COLOR_PATTERN.test(bareUtility)) violations.push('palette-color');
	if (OPACITY_MODIFIER_PATTERN.test(bareUtility)) {
		violations.push('opacity-modifier');
	}
	if (variants.some((variant) => ATTRIBUTE_GROUP_VARIANT.test(variant))) {
		violations.push('attribute-group-variant');
	}
	return violations;
}
