import type { HueShift } from '#theme/derive/derivation_types.ts';
import { fadeWeight } from '#theme/derive/fade_weight.ts';

const FULL_TURN_DEGREES = 360;

/** Distance in degrees at which a hue shift has faded to nothing. */
export const HUE_FADE_DEGREES = 40;

/** What the CSS of a hue shift gives for a hue: `offset * max(0, 1 - max(h - center, center - h) / 40)`. */
export function shiftHue(
	hue: number,
	shift: Readonly<HueShift> | undefined
): number {
	if (shift === undefined) return hue;
	const weight = fadeWeight(hue, shift.center, HUE_FADE_DEGREES);
	return (hue + shift.offset * weight + FULL_TURN_DEGREES) % FULL_TURN_DEGREES;
}
