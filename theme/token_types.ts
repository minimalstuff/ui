import type { ModeDerivations } from '#theme/derive/derivation_types.ts';

/**
 * `contract` tokens are public and documented. `internal` tokens are
 * namespaced but undocumented (utilities and the reset read them). `hook`
 * tokens are public per-component settings the library reads but never
 * declares. `runtime` tokens are set by the library's own JavaScript.
 */
export type TokenKind = 'contract' | 'internal' | 'hook' | 'runtime';

export type TokenFamily =
	| 'color'
	| 'color-scheme'
	| 'spacing'
	| 'radius'
	| 'border'
	| 'focus'
	| 'shadow'
	| 'font-family'
	| 'heading'
	| 'effect'
	| 'press'
	| 'font-size'
	| 'line-height'
	| 'font-weight'
	| 'letter-spacing'
	| 'ease'
	| 'duration'
	| 'enter'
	| 'icon'
	| 'transition'
	| 'container'
	| 'reset'
	| 'component';

export type PaletteColorReference = {
	readonly palette: string;
	readonly shade?: number;
	readonly alpha?: number;
};

export type AliasColorReference = {
	readonly aliasOf: string;
};

export type ColorReference = PaletteColorReference | AliasColorReference;

type TokenIdentity = {
	readonly name: string;
	readonly kind: TokenKind;
	readonly description: string;
};

type ColorTokenShape = TokenIdentity & {
	readonly type: 'color';
	readonly family: 'color';
	readonly light: ColorReference;
	readonly dark: ColorReference;
};

/** A colour a theme provides. */
export type BaseColorToken = ColorTokenShape & {
	readonly origin: 'base';
};

/**
 * A colour computed from base ones. `light` and `dark` are what it is by
 * default; `derivation` is the formula `derive.css` recomputes it with, which
 * gives the default again when the bases are the default ones.
 */
export type DerivedColorToken = ColorTokenShape & {
	readonly origin: 'derived';
	readonly derivation: ModeDerivations;
};

export type ColorToken = BaseColorToken | DerivedColorToken;

export type SchemeToken = TokenIdentity & {
	readonly type: 'scheme';
	readonly family: 'color-scheme';
	readonly light: string;
	readonly dark: string;
};

/**
 * `genericName` is the variable presetWind4 66.13 emits for the same value;
 * utilities reading it are renamed to `name` after generation. A token that
 * only the library's own rules read has none.
 */
export type ValueToken = TokenIdentity & {
	readonly type: 'value';
	readonly family: TokenFamily;
	readonly value: string;
	readonly genericName?: string;
};

/**
 * A token whose value depends on the colour mode, other than a colour: like a
 * colour token it has a light and a dark source, and the resolved token reads
 * the source of the current mode.
 */
export type ModeValueToken = TokenIdentity & {
	readonly type: 'mode-value';
	readonly family: 'shadow';
	readonly light: string;
	readonly dark: string;
};

/**
 * A hook or a runtime variable of one component: never declared by the
 * stylesheet. `fallback` is the expression the component reads when the
 * variable is unset, which is what it renders today; a runtime variable has
 * none.
 */
export type ListedToken = TokenIdentity & {
	readonly type: 'listed';
	readonly family: 'component';
	readonly component: string;
	readonly fallback?: string;
};

export type Token =
	| ColorToken
	| SchemeToken
	| ValueToken
	| ModeValueToken
	| ListedToken;
