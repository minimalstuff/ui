import type { AccentRole } from '#theme/derive/accent_role.ts';
import {
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';

const HOVER = relativeRecipe({
	lightness: { offset: -0.072 },
	chroma: { scale: 0.869 },
});
const ACTIVE = relativeRecipe({
	lightness: { offset: -0.133 },
	chroma: { scale: 0.722 },
});

/** Recipes of the `danger` tone: every soft fill is a tint of the solid colour. */
export const DANGER_RECIPES: Readonly<Record<AccentRole, ModeRecipes>> = {
	hover: { light: HOVER, dark: HOVER },
	active: { light: ACTIVE, dark: ACTIVE },
	ink: {
		light: relativeRecipe({
			lightness: { maximum: 0.505 },
			chroma: { scale: 0.869, maximum: 0.213 },
		}),
		dark: relativeRecipe({
			lightness: { minimum: 0.808 },
			chroma: { scale: 0.465 },
			hueOffset: -7.8,
		}),
	},
	border: { light: mixRecipe(45.5, 'surface'), dark: ACTIVE },
	soft: {
		light: mixRecipe(6.5, 'surface'),
		dark: mixRecipe(11, 'transparent'),
	},
	'soft-hover': {
		light: mixRecipe(14.5, 'surface'),
		dark: mixRecipe(22, 'transparent'),
	},
	'soft-active': {
		light: mixRecipe(26.5, 'surface'),
		dark: mixRecipe(33, 'transparent'),
	},
};
