import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';

const HOVER = relativeRecipe({
	lightness: { offset: -0.078 },
	chroma: { scale: 0.844 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.133 },
	chroma: { scale: 0.704 },
	hueOffset: -8.7,
});
const DARK_HUE_OFFSET = 19.6;
const LIGHT_SOFT_LIGHTNESS = 0.433;

/**
 * Recipes of the `warning` tone. The solid colour is a brown (hue 66) while
 * its tints and borders are yellow (hue 98 to 103), so every fill and border
 * other than hover and active is a relative colour with a hue offset: no mix
 * of the solid colour reaches them (deltaE_ok up to 0.154).
 */
export const WARNING_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: { maximum: 0.537 },
			chroma: { maximum: 0.135 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.905 },
			chroma: { scale: 1.348, maximum: 0.182 },
			hueOffset: 31.7,
		}),
	},
	border: {
		light: relativeRecipe({
			lightness: { offset: 0.351 },
			chroma: { scale: 1.348, maximum: 0.182 },
			hueOffset: 31.7,
		}),
		dark: HOVER,
	},
	soft: {
		light: relativeRecipe({
			lightness: { offset: LIGHT_SOFT_LIGHTNESS },
			chroma: { scale: 0.193 },
			hueOffset: 35.8,
		}),
		dark: relativeRecipe({
			lightness: { offset: 0.241 },
			chroma: { scale: 1.363, maximum: 0.184 },
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: relativeRecipe({
			lightness: { offset: 0.419 },
			chroma: { scale: 0.526 },
			hueOffset: 36.8,
		}),
		dark: relativeRecipe({
			lightness: { offset: 0.241 },
			chroma: { scale: 1.363, maximum: 0.184 },
			hueOffset: DARK_HUE_OFFSET,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: relativeRecipe({
			lightness: { offset: 0.391 },
			chroma: { scale: 0.956 },
			hueOffset: 35.1,
		}),
		dark: relativeRecipe({
			lightness: { offset: 0.241 },
			chroma: { scale: 1.363, maximum: 0.184 },
			hueOffset: DARK_HUE_OFFSET,
			alpha: 0.3,
		}),
	},
};
