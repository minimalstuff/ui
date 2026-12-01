import type { AccentRole } from '#theme/derive/accent_role.ts';
import { BLUE_LIGHT_TINT } from '#theme/derive/blue_light_tint.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import type { AdjustedColor } from '#theme/derive/derivation_types.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';

const BASE_HUE = 262.9;

const HOVER = relativeRecipe({
	lightness: { offset: -0.058 },
	chroma: { scale: 0.992 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.122 },
	chroma: { scale: 0.812 },
});
const DARK_BORDER = relativeRecipe({
	lightness: { offset: -0.122, minimum: 0.424 },
	chroma: { scale: 0.812 },
});
const LIGHT_BORDER_TINT: AdjustedColor = {
	lightness: { constant: 0.67 },
	chroma: { scale: 0.735, maximum: 0.18 },
	hueShift: { offset: -11.1, center: BASE_HUE },
};
const DARK_SOFT_LIGHTNESS = { minimum: 0.623, maximum: 0.723 };
const DARK_SOFT_CHROMA = { scale: 0.873 };

/**
 * Recipes of the blue accent tones (`primary`, `info`). The light soft fills
 * and border are tints of a pre-adjusted colour (a fixed lightness, a
 * capped chroma, a hue nudged towards the tint's) mixed into the surface:
 * bounded whatever the base, and following the surface. The dark soft fills
 * read the tone a little lighter than the solid, as a relative colour with
 * an alpha.
 */
export const PRIMARY_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: {
				fadingMaximum: {
					high: 0.488,
					low: 0.478,
					center: 262.9,
					width: INK_FADE_DEGREES,
				},
			},
			chroma: { scale: 0.992, maximum: 0.243 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.809 },
			chroma: { scale: 0.429 },
			hueShift: { offset: -11.1, center: BASE_HUE },
		}),
	},
	border: {
		light: mixRecipe(58, 'surface', LIGHT_BORDER_TINT),
		dark: DARK_BORDER,
	},
	soft: {
		light: mixRecipe(7.5, 'surface', BLUE_LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: mixRecipe(17, 'surface', BLUE_LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: mixRecipe(29.5, 'surface', BLUE_LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.3,
		}),
	},
};
