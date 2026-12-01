import {
	aliasRecipe,
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';

const LIGHT_SOFT_ACTIVE = relativeRecipe({
	lightness: { offset: -0.056 },
	chroma: { scale: 1.667, maximum: 0.01 },
});

/**
 * Recipes of the `neutral` tone. Its dark hover and active fills get lighter
 * than the solid colour, as the defaults do. The chroma of a grey is close
 * to nothing, so a scale above 1 is capped at the chroma the default reaches:
 * a coloured base cannot saturate a state.
 */
export const NEUTRAL_RECIPES = {
	hover: {
		light: relativeRecipe({
			lightness: { offset: -0.056 },
			chroma: { scale: 1.667, maximum: 0.01 },
		}),
		dark: relativeRecipe({
			lightness: { offset: 0.105 },
			chroma: { scale: 0.9 },
		}),
	},
	active: {
		light: relativeRecipe({
			lightness: { offset: -0.221 },
			chroma: { scale: 3.667, maximum: 0.022 },
		}),
		dark: relativeRecipe({
			lightness: { offset: 0.261 },
			chroma: { scale: 0.733 },
		}),
	},
	soft: {
		light: relativeRecipe({
			lightness: { offset: 0.039 },
			chroma: { scale: 0.5 },
		}),
		dark: relativeRecipe({
			lightness: { offset: -0.073 },
			chroma: { scale: 1.133, maximum: 0.034 },
			alpha: 0.5,
		}),
	},
	'soft-hover': {
		light: aliasRecipe(),
		dark: mixRecipe(50, 'transparent'),
	},
	'soft-active': {
		light: LIGHT_SOFT_ACTIVE,
		dark: mixRecipe(80, 'transparent'),
	},
} as const satisfies Readonly<Record<string, ModeRecipes>>;
