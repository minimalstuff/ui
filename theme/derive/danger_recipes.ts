import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import type { AdjustedColor } from '#theme/derive/derivation_types.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';

const BASE_HUE = 27.3;

const HOVER = relativeRecipe({
	lightness: { offset: -0.072 },
	chroma: { scale: 0.869 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.133 },
	chroma: { scale: 0.722 },
});
const DARK_BORDER = relativeRecipe({
	lightness: { offset: -0.133, minimum: 0.444 },
	chroma: { scale: 0.722 },
});
const DARK_SOFT_LIGHTNESS = { minimum: 0.637, maximum: 0.737 };
const DARK_SOFT_CHROMA = { scale: 0.967 };
const LIGHT_TINT: AdjustedColor = {
	lightness: { constant: 0.57 },
	chroma: { scale: 0.918, maximum: 0.225 },
	hueShift: { offset: -9.5, center: BASE_HUE },
};
const LIGHT_BORDER_TINT: AdjustedColor = {
	lightness: { constant: 0.62 },
	chroma: { scale: 0.918, maximum: 0.225 },
	hueShift: { offset: -7.8, center: BASE_HUE },
};

/**
 * Recipes of the `danger` tone. The light soft fills and border are tints of
 * a pre-adjusted colour mixed into the surface; the dark soft fills are
 * tints of the solid colour over transparent.
 */
export const DANGER_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: {
				fadingMaximum: {
					high: 0.505,
					low: 0.49,
					center: 27.3,
					width: INK_FADE_DEGREES,
				},
			},
			chroma: { scale: 0.869, maximum: 0.213 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.808 },
			chroma: { scale: 0.465 },
			hueShift: { offset: -7.8, center: BASE_HUE },
		}),
	},
	border: {
		light: mixRecipe(50.5, 'surface', LIGHT_BORDER_TINT),
		dark: DARK_BORDER,
	},
	soft: {
		light: mixRecipe(6.5, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: mixRecipe(14.5, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: mixRecipe(27, 'surface', LIGHT_TINT),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.3,
		}),
	},
};
