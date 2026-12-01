import { BORDER_FOCUS_TOKENS } from '#theme/border_focus_tokens.ts';
import { EFFECT_TOKENS } from '#theme/effect_tokens.ts';
import { ICON_TOKENS } from '#theme/icon_tokens.ts';
import { LISTED_TOKENS } from '#theme/listed_tokens.ts';
import { MOTION_TOKENS } from '#theme/motion_tokens.ts';
import { RADIUS_FAMILY_TOKENS } from '#theme/radius_family_tokens.ts';
import { SHADOW_TOKENS } from '#theme/shadow_tokens.ts';
import { SURFACE_COLOR_TOKENS } from '#theme/surface_color_tokens.ts';
import type { SchemeToken, Token } from '#theme/token_types.ts';
import { TONE_COLOR_TOKENS } from '#theme/tone_color_tokens.ts';
import { TYPOGRAPHY_TOKENS } from '#theme/typography_tokens.ts';
import { VALUE_TOKENS } from '#theme/value_tokens.ts';

const COLOR_SCHEME_TOKEN: SchemeToken = {
	type: 'scheme',
	family: 'color-scheme',
	kind: 'internal',
	name: '--ms-color-scheme',
	light: 'light',
	dark: 'dark',
	description: 'Value the ms-scheme utility gives to color-scheme.',
};

/**
 * The single source of truth for every custom property the stylesheet
 * declares or reads. Build tooling only: nothing here ships in the library's
 * JavaScript.
 */
export const TOKEN_MANIFEST: readonly Token[] = [
	...TONE_COLOR_TOKENS,
	...SURFACE_COLOR_TOKENS,
	COLOR_SCHEME_TOKEN,
	...VALUE_TOKENS,
	...RADIUS_FAMILY_TOKENS,
	...BORDER_FOCUS_TOKENS,
	...SHADOW_TOKENS,
	...TYPOGRAPHY_TOKENS,
	...EFFECT_TOKENS,
	...MOTION_TOKENS,
	...ICON_TOKENS,
	...LISTED_TOKENS,
];
