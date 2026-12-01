import type { OklabColor } from '#theme/derive/oklab_color.ts';
import type { ColorMode } from '#theme/token_names.ts';
import type { UIThemeGroup } from '#types/theme_group';

export type DerivedTokenFact = {
	readonly name: string;
	readonly group: UIThemeGroup;
};

/** What the browser tests of `derive.css` cannot read from the manifest themselves. */
export type DeriveFixture = {
	readonly styleSheet: string;
	readonly deriveSheet: string;
	readonly guardCondition: string;
	readonly derivedTokens: readonly DerivedTokenFact[];
};

/** Base colours (resolved token name to CSS colour) that replace the defaults of a mode. */
export type DeriveExpectationRequest = {
	readonly mode: ColorMode;
	readonly bases: Readonly<Record<string, string>>;
};

/** The colour the formulas give every derived token, by token name. */
export type DeriveExpectation = Readonly<Record<string, OklabColor>>;
