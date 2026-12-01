import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { srgbToOklab } from '#theme/derive/srgb_to_oklab.ts';

type HslBase = { readonly saturation: number; readonly lightness: number };

const HUE_STEP_DEGREES = 30;
const FULL_TURN_DEGREES = 360;
const CHANNEL_MAXIMUM = 255;
const SECTOR_DEGREES = 30;

/** Saturated mid-tone, pastel, deep, washed-out and nearly white versions of a hue. */
const HSL_BASES: readonly HslBase[] = [
	{ saturation: 1, lightness: 0.5 },
	{ saturation: 1, lightness: 0.85 },
	{ saturation: 1, lightness: 0.25 },
	{ saturation: 0.5, lightness: 0.5 },
	{ saturation: 1, lightness: 0.97 },
];

function convertChannel(
	offset: number,
	hue: number,
	base: Readonly<HslBase>
): number {
	const sector = (offset + hue / SECTOR_DEGREES) % 12;
	const amplitude =
		base.saturation * Math.min(base.lightness, 1 - base.lightness);
	return (
		(base.lightness -
			amplitude * Math.max(-1, Math.min(sector - 3, 9 - sector, 1))) *
		CHANNEL_MAXIMUM
	);
}

function convertHslToOklab(hue: number, base: Readonly<HslBase>): OklabColor {
	return srgbToOklab(
		convertChannel(0, hue, base),
		convertChannel(8, hue, base),
		convertChannel(4, hue, base)
	);
}

/**
 * Brand colours a theme could bring, all inside sRGB: twelve hues around the
 * wheel at five saturation and lightness pairs (pure yellow and cyan are
 * very light, blue is dark), plus a grey with no chroma and its hue missing,
 * a near black and white.
 */
export function buildAdversarialBases(): readonly OklabColor[] {
	const hues = Array.from(
		{ length: FULL_TURN_DEGREES / HUE_STEP_DEGREES },
		(_, index) => index * HUE_STEP_DEGREES
	);
	const wheel = HSL_BASES.flatMap((base) =>
		hues.map((hue) => convertHslToOklab(hue, base))
	);
	return [
		...wheel,
		{ lightness: 0.5, a: 0, b: 0, alpha: 1 },
		{ lightness: 0.15, a: -0.002, b: -0.02, alpha: 1 },
		{ lightness: 1, a: 0, b: 0, alpha: 1 },
	];
}
