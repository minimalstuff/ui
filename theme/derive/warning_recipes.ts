import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import type { AdjustedColor } from '#theme/derive/derivation_types.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';

const BASE_HUE = 66.4;

const HOVER = relativeRecipe({
	lightness: { offset: -0.078 },
	chroma: { scale: 0.844 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.133 },
	chroma: { scale: 0.704 },
	hueShift: { offset: -8.7, center: BASE_HUE },
});
const LIGHT_TINT: AdjustedColor = {
	lightness: { constant: 0.92 },
	chroma: { scale: 1.407, maximum: 0.19 },
	hueShift: { offset: 35.9, center: BASE_HUE },
};
const LIGHT_BORDER_TINT: AdjustedColor = {
	lightness: { constant: 0.9 },
	chroma: { scale: 1.37, maximum: 0.185 },
	hueShift: { offset: 31.7, center: BASE_HUE },
};
const DARK_BORDER = relativeRecipe({
	lightness: { offset: -0.078, minimum: 0.476 },
	chroma: { scale: 0.844 },
});
const DARK_SOFT_LIGHTNESS = { minimum: 0.795, maximum: 0.895 };
const DARK_SOFT_CHROMA = { scale: 1.363, maximum: 0.184 };
const DARK_SOFT_HUE_SHIFT = { offset: 19.6, center: BASE_HUE };

/**
 * Recipes of the `warning` tone. The solid colour is a brown (hue 66) while
 * its tints and borders are yellow (hue 98 to 103): the light fills and
 * border mix a pre-adjusted colour (pale, vivid, nudged to yellow) into the
 * surface, and the dark soft fills are relative colours with the same
 * nudge. The nudge fades to nothing 40 degrees away from the default hue, so
 * a pink or an orange base keeps its own hue.
 */
export const WARNING_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: {
				fadingMaximum: {
					high: 0.554,
					low: 0.505,
					center: 66.4,
					width: INK_FADE_DEGREES,
				},
			},
			chroma: { maximum: 0.135 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.905 },
			chroma: { scale: 1.348, maximum: 0.182 },
			hueShift: { offset: 31.7, center: BASE_HUE },
		}),
	},
	border: {
		light: mixRecipe(97, 'surface', LIGHT_BORDER_TINT),
		dark: DARK_BORDER,
	},
	soft: {
		light: mixRecipe(15, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			hueShift: DARK_SOFT_HUE_SHIFT,
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: mixRecipe(37, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			hueShift: DARK_SOFT_HUE_SHIFT,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: mixRecipe(68, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			hueShift: DARK_SOFT_HUE_SHIFT,
			alpha: 0.3,
		}),
	},
};
