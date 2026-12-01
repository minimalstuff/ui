/** A colour in OKLab with its alpha, the space every derivation is computed in. */
export type OklabColor = {
	readonly lightness: number;
	readonly a: number;
	readonly b: number;
	readonly alpha: number;
};
