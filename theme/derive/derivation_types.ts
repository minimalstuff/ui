/**
 * One channel of an OKLCH relative colour: the channel keyword, scaled and
 * shifted, then held between a minimum and a maximum. Written in CSS as
 * `calc(l * scale + offset)`, clamped with `max()` and `min()`.
 */
export type ChannelTransform = {
	readonly scale?: number;
	readonly offset?: number;
	readonly minimum?: number;
	readonly maximum?: number;
};

/** The colour of another token, as it is. */
export type AliasDerivation = {
	readonly kind: 'alias';
	readonly source: string;
};

/**
 * `oklch(from <source> <lightness> <chroma> <hue> [/ <alpha>])`. The hue
 * only takes an offset: a grey has no hue, and scaling a missing hue is
 * meaningless.
 */
export type RelativeDerivation = {
	readonly kind: 'relative';
	readonly source: string;
	readonly lightness: ChannelTransform;
	readonly chroma: ChannelTransform;
	readonly hueOffset?: number;
	readonly alpha?: number;
};

/**
 * `color-mix(in oklab, <source> <amount>%, <into>)` where `into` is the
 * keyword `transparent` (a tint that lets the page through) or the name of
 * another token (a tint over that token, such as the surface).
 */
export type MixDerivation = {
	readonly kind: 'mix';
	readonly source: string;
	readonly amount: number;
	readonly into: string;
};

export type Derivation = AliasDerivation | RelativeDerivation | MixDerivation;

/** How a derived colour token is computed from the base ones, per mode. */
export type ModeDerivations = {
	readonly light: Derivation;
	readonly dark: Derivation;
};
