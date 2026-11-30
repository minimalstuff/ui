import type { Rule } from 'unocss';

import { SHADOW_COMPOSITION } from '#theme/shadow_composition.ts';
import { SHADOW_TOKENS } from '#theme/shadow_tokens.ts';

const SHADOW_NAME_PREFIX = '--ms-shadow-';
const NO_SHADOW = '0 0 #0000';

function buildShadowDeclarations(shadow: string): Record<string, string> {
	return { '--un-shadow': shadow, 'box-shadow': SHADOW_COMPOSITION };
}

/**
 * `ms-shadow-<role>` sets `--un-shadow` to the whole shadow token and composes
 * `box-shadow` like presetWind4, so a ring and a shadow still share one
 * element. `ms-shadow-none` keeps its name and drops the shadow only.
 */
export const SHADOW_RULES: readonly Rule[] = [
	...SHADOW_TOKENS.map(({ name }): Rule => {
		const role = name.slice(SHADOW_NAME_PREFIX.length);
		return [`ms-shadow-${role}`, buildShadowDeclarations(`var(${name})`)];
	}),
	['ms-shadow-none', buildShadowDeclarations(NO_SHADOW)],
];
