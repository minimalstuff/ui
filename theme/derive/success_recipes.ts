import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';

const HOVER = relativeRecipe({
	lightness: { offset: -0.079 },
	chroma: { scale: 0.773 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.134 },
	chroma: { scale: 0.617 },
});

/**
 * Recipes of the `success` tone. The light soft fills and border cannot be a
 * tint of the solid colour: the green tints are much more saturated than the
 * solid mixed into the surface (deltaE_ok 0.012 to 0.103), so they are
 * relative colours.
 */
export const SUCCESS_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: { maximum: 0.527 },
			chroma: { maximum: 0.154 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.871 },
			chroma: { scale: 0.974 },
			hueOffset: 4.4,
		}),
	},
	border: {
		light: relativeRecipe({
			lightness: { offset: 0.344 },
			chroma: { scale: 0.974 },
			hueOffset: 4.4,
		}),
		dark: HOVER,
	},
	soft: {
		light: relativeRecipe({
			lightness: { offset: 0.455 },
			chroma: { scale: 0.117 },
		}),
		dark: mixRecipe(16.5, 'transparent'),
	},
	'soft-hover': {
		light: relativeRecipe({
			lightness: { offset: 0.435 },
			chroma: { scale: 0.286 },
		}),
		dark: mixRecipe(33.5, 'transparent'),
	},
	'soft-active': {
		light: relativeRecipe({
			lightness: { offset: 0.398 },
			chroma: { scale: 0.545 },
		}),
		dark: mixRecipe(50, 'transparent'),
	},
};
