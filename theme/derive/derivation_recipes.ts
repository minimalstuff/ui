import type {
	AliasDerivation,
	MixDerivation,
	RelativeDerivation,
} from '#theme/derive/derivation_types.ts';
import { colorTokenName } from '#theme/token_names.ts';

type WithoutSource<TDerivation> = Omit<TDerivation, 'source'>;

/** A derivation whose source token is chosen where it is used: a tone has the same recipes for every tone of its kind. */
export type DerivationRecipe =
	| WithoutSource<AliasDerivation>
	| WithoutSource<RelativeDerivation>
	| WithoutSource<MixDerivation>;

export type ModeRecipes = {
	readonly light: DerivationRecipe;
	readonly dark: DerivationRecipe;
};

export function aliasRecipe(): DerivationRecipe {
	return { kind: 'alias' };
}

export function relativeRecipe(
	parts: Readonly<WithoutSource<Omit<RelativeDerivation, 'kind'>>>
): DerivationRecipe {
	return { kind: 'relative', ...parts };
}

/** A tint of the source over `transparent` or over the surface token. */
export function mixRecipe(
	amount: number,
	into: 'transparent' | 'surface'
): DerivationRecipe {
	return {
		kind: 'mix',
		amount,
		into: into === 'surface' ? colorTokenName('surface') : 'transparent',
	};
}
