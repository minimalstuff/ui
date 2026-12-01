import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';

const HOVER = relativeRecipe({
	lightness: { offset: -0.058 },
	chroma: { scale: 0.992 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.122 },
	chroma: { scale: 0.812 },
});
const DARK_SOFT_LIGHTNESS = { offset: 0.077 };
const DARK_SOFT_CHROMA = { scale: 0.873 };

/**
 * Recipes of the blue accent tones (`primary`, `info`). The light border
 * cannot be a tint of the solid colour: its hue differs from the solid by 11
 * degrees, which a mix cannot follow (deltaE_ok 0.020 at best). The dark soft
 * fills read the tone a little lighter than the solid, so they are relative
 * colours with an alpha.
 */
export const PRIMARY_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: { maximum: 0.488 },
			chroma: { scale: 0.992, maximum: 0.243 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.809 },
			chroma: { scale: 0.429 },
			hueOffset: -11.1,
		}),
	},
	border: {
		light: relativeRecipe({
			lightness: { offset: 0.263 },
			chroma: { scale: 0.429 },
			hueOffset: -11.1,
		}),
		dark: ACTIVE,
	},
	soft: {
		light: mixRecipe(6.5, 'surface'),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.1,
		}),
	},
	'soft-hover': {
		light: mixRecipe(14.5, 'surface'),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.2,
		}),
	},
	'soft-active': {
		light: mixRecipe(25.5, 'surface'),
		dark: relativeRecipe({
			lightness: DARK_SOFT_LIGHTNESS,
			chroma: DARK_SOFT_CHROMA,
			alpha: 0.3,
		}),
	},
};
