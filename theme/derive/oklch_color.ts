/** A colour in OKLCH with its alpha; `hue` is in degrees. */
export type OklchColor = {
	readonly lightness: number;
	readonly chroma: number;
	readonly hue: number;
	readonly alpha: number;
};
