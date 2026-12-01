/**
 * One channel of an OKLCH relative colour: the channel keyword, scaled and
 * shifted, then held between a minimum and a maximum. Written in CSS as
 * `calc(l * scale + offset)`, clamped with `max()` and `min()`.
 */
export type ChannelTransform = {
	/** A fixed value that ignores the channel and the other fields. */
	readonly constant?: number;
	readonly scale?: number;
	readonly offset?: number;
	readonly minimum?: number;
	readonly maximum?: number;
	/** A maximum that depends on the hue of the source: `high` at the `center` hue, `low` `width` degrees or more away. */
	readonly fadingMaximum?: FadingMaximum;
};

export type FadingMaximum = {
	readonly high: number;
	readonly low: number;
	readonly center: number;
	readonly width: number;
};

/** The colour of another token, as it is. */
export type AliasDerivation = {
	readonly kind: 'alias';
	readonly source: string;
};

/**
 * A hue offset that fades out away from the hue `center` (the hue of the
 * default base): `offset * max(0, 1 - distance / 40)` with the distance in
 * degrees. Exact at the default base, continuous, and zero for a base 40
 * degrees or more away, so a pink base is not pulled towards orange.
 */
export type HueShift = {
	readonly offset: number;
	readonly center: number;
};

/** A colour read from a source with its lightness, chroma and hue changed. A grey has no hue, so the hue only takes a shift. */
export type AdjustedColor = {
	readonly lightness: ChannelTransform;
	readonly chroma: ChannelTransform;
	readonly hueShift?: HueShift;
};

/** `oklch(from <source> <lightness> <chroma> <hue> [/ <alpha>])`. */
export type RelativeDerivation = AdjustedColor & {
	readonly kind: 'relative';
	readonly source: string;
	readonly alpha?: number;
};

/**
 * `color-mix(in oklab, <source> <amount>%, <into>)` where `into` is the
 * keyword `transparent` (a tint that lets the page through) or the name of
 * another token (a tint over that token, such as the surface). With
 * `adjust`, the source is first changed as a relative colour is, so the tint
 * does not depend on how light the base is: a bright base gives the same
 * bounded tint as a dark one.
 */
export type MixDerivation = {
	readonly kind: 'mix';
	readonly source: string;
	readonly amount: number;
	readonly into: string;
	readonly adjust?: AdjustedColor;
};

export type Derivation = AliasDerivation | RelativeDerivation | MixDerivation;

/** How a derived colour token is computed from the base ones, per mode. */
export type ModeDerivations = {
	readonly light: Derivation;
	readonly dark: Derivation;
};
