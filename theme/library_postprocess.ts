import type { Postprocessor, UtilObject } from 'unocss';

import { renameGenericVariables } from '#theme/rename_generic_variables.ts';
import { stripColorOpacity } from '#theme/strip_color_opacity.ts';

const LAB_SUPPORTS_PARENT = '@supports (color: color-mix(in lab, red, red))';
const OPACITY_REGISTRATION_PATTERN = /^@property --un-[\w-]+-opacity$/;

function isRedundantColorRule(utility: Readonly<UtilObject>): boolean {
	return (
		utility.parent === LAB_SUPPORTS_PARENT ||
		OPACITY_REGISTRATION_PATTERN.test(utility.selector ?? '')
	);
}

function rewriteEntryValue(
	value: string | number | undefined
): string | number | undefined {
	if (typeof value !== 'string') return value;
	return renameGenericVariables(stripColorOpacity(value));
}

/**
 * Applied to every utility presetWind4 generates:
 * - colour utilities read their token directly instead of mixing it with an
 *   opacity variable, so the oklab `@supports` duplicate and the `--un-*-opacity`
 *   registrations they needed are dropped;
 * - generic variables (`--spacing`, `--radius-md`...) take their contract name.
 */
export const libraryPostprocess: Postprocessor = (utility) => {
	if (isRedundantColorRule(utility)) return [];
	for (const entry of utility.entries) {
		entry[0] = renameGenericVariables(entry[0]);
		entry[1] = rewriteEntryValue(entry[1]);
	}
};
