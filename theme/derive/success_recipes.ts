import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import type { AdjustedColor } from '#theme/derive/derivation_types.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';

const BASE_HUE = 150.1;

const HOVER = relativeRecipe({
	lightness: { offset: -0.079 },
	chroma: { scale: 0.773 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.134 },
	chroma: { scale: 0.617 },
});
const DARK_BORDER = relativeRecipe({
	lightness: { offset: -0.079, minimum: 0.448 },
	chroma: { scale: 0.773 },
});
const DARK_SOFT_LIGHTNESS = { minimum: 0.723, maximum: 0.823 };
const DARK_SOFT_CHROMA = { scale: 1.422, maximum: 0.219 };
const LIGHT_TINT: AdjustedColor = {
	lightness: { constant: 0.83 },
	chroma: { scale: 1.234, maximum: 0.19 },
	hueShift: { offset: 6.1, center: BASE_HUE },
};
const LIGHT_BORDER_TINT: AdjustedColor = {
	lightness: { constant: 0.84 },
	chroma: { scale: 1.201, maximum: 0.185 },
	hueShift: { offset: 4.4, center: BASE_HUE },
};

/**
 * Recipes of the `success` tone. The green tints are more saturated than the
 * solid colour mixed into the surface can give, so the light soft fills and
 * border mix a pre-adjusted colour (lighter, with more chroma) into the
 * surface. The dark soft fills are tints of the solid colour over
 * transparent.
 */
export const SUCCESS_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: {
				fadingMaximum: {
					high: 0.527,
					low: 0.495,
					center: 150.1,
					width: INK_FADE_DEGREES,
				},
			},
			chroma: { maximum: 0.154 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.871 },
			chroma: { scale: 0.974 },
			hueShift: { offset: 4.4, center: BASE_HUE },
		}),
	},
	border: {
		light: mixRecipe(81, 'surface', LIGHT_BORDER_TINT),
		dark: DARK_BORDER,
	},
	soft: {
		light: mixRecipe(10, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: mixRecipe(23, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: mixRecipe(44, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.3,
		}),
	},
};
