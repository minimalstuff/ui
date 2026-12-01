import type {
	DerivationRecipe,
	ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import type {
	Derivation,
	ModeDerivations,
} from '#theme/derive/derivation_types.ts';

function bindRecipe(source: string, recipe: DerivationRecipe): Derivation {
	return { ...recipe, source };
}

/** The derivations of both modes of a token read from `source`. */
export function bindRecipes(
	source: string,
	recipes: Readonly<ModeRecipes>
): ModeDerivations {
	return {
		light: bindRecipe(source, recipes.light),
		dark: bindRecipe(source, recipes.dark),
	};
}
