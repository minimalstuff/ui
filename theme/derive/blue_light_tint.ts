import type { AdjustedColor } from '#theme/derive/derivation_types.ts';

/**
 * The colour the light soft fills of the blue tones mix into the surface: a
 * fixed lightness, a chroma capped at what the tint needs and a hue nudged
 * towards the tint's, fading out 40 degrees from the default blue. Shared by
 * `primary`, `info` and the selection shades.
 */
export const BLUE_LIGHT_TINT: AdjustedColor = {
	lightness: { constant: 0.6 },
	chroma: { scale: 0.796, maximum: 0.195 },
	hueShift: { offset: -8.1, center: 262.9 },
};
