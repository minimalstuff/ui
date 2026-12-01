import { bindRecipes } from '#theme/derive/bind_recipes.ts';
import type { ModeDerivations } from '#theme/derive/derivation_types.ts';
import {
	SURFACE_RECIPES,
	type SurfaceDerivedRole,
} from '#theme/derive/surface_recipes.ts';
import { colorTokenName } from '#theme/token_names.ts';

/** The derivations of a derived colour that is not a tone role, read from its source token. */
export function surfaceDerivation(role: SurfaceDerivedRole): ModeDerivations {
	const { source, recipes } = SURFACE_RECIPES[role];
	return bindRecipes(colorTokenName(source), recipes);
}
