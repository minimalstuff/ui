import type { Preset } from 'unocss';

import { renameGenericVariables } from '#theme/rename_generic_variables.ts';

const OPACITY_INITIAL_VALUE_PATTERN = /--un-[\w-]+-opacity:[^;}]*;?/g;

/**
 * Wraps the preflights of a preset so the reset and the `--un-*` initial
 * values go through the same variable renaming as the utilities, and drops
 * the opacity variables no colour utility reads any more.
 */
export function withLibraryPreflights(preset: Readonly<Preset>): Preset {
	return {
		...preset,
		preflights: preset.preflights?.map((preflight) => ({
			...preflight,
			getCSS: async (context) => {
				const css = await preflight.getCSS(context);
				if (!css) return css;
				return renameGenericVariables(
					css.replace(OPACITY_INITIAL_VALUE_PATTERN, '')
				);
			},
		})),
	};
}
