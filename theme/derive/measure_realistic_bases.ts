import { buildRealisticBases } from '#theme/derive/build_realistic_bases.ts';
import { compositeOver } from '#theme/derive/composite_over.ts';
import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deltaEOk } from '#theme/derive/delta_e_ok.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { toOklch } from '#theme/derive/to_oklch.ts';
import { colorTokenName, type ColorMode } from '#theme/token_names.ts';

export type TonePrototype = {
	readonly name: string;
	readonly defaultHue: number;
};

/** The surface a check replaces (both the surface and the overlay one), or `undefined` for the defaults. */
export type SurfaceOverride = OklabColor | undefined;

export type RealisticBaseMeasures = {
	readonly softMinimum: number;
	readonly softActiveMaximum: number;
	readonly isSoftGrowing: boolean;
	readonly borderMinimum: number;
	/** Ink contrast on the soft fill for bases outside the window around the default hue. */
	readonly inkContrastOutsideWindow: number;
	/** Inside the window: the largest amount by which the ratio falls short of the lower of 4.5:1 and the ratio the default ink gives on the same soft fill and surface. */
	readonly inkContrastShortfallInsideWindow: number;
	/** Inside the window: the smallest ratio. */
	readonly inkContrastInsideWindow: number;
	/** Inside the window: the smallest ratio minus the ratio the default ink gives on the same soft fill and surface. */
	readonly inkContrastGainInsideWindow: number;
	readonly hueDriftMaximum: number;
};

const SOFT_ROLES = ['soft', 'soft-hover', 'soft-active'] as const;
const FAR_FROM_DEFAULT_HUE_DEGREES = 40;
const MINIMUM_HUE_CHROMA = 0.002;
const FULL_TURN_DEGREES = 360;
const HALF_TURN_DEGREES = 180;
const TEXT_CONTRAST = 4.5;
const BASES = buildRealisticBases();

function measureHueDrift(first: number, second: number): number {
	const difference =
		((first - second + FULL_TURN_DEGREES + HALF_TURN_DEGREES) %
			FULL_TURN_DEGREES) -
		HALF_TURN_DEGREES;
	return Math.abs(difference);
}

function listBackdrops(
	mode: ColorMode,
	surface: SurfaceOverride
): readonly OklabColor[] {
	if (surface !== undefined) return [surface];
	return ['surface', 'surface-overlay'].map((role) =>
		readDefaultColor(colorTokenName(role), mode)
	);
}

/**
 * What the formulas of a tone give for lightness 0.45 to 0.85, chroma 0.05 to
 * 0.25 and twelve hues, in a mode: the weakest and the strongest results of
 * the checks of the contract (see `realistic_bases.test.ts`).
 */
export function measureRealisticBases(
	tone: Readonly<TonePrototype>,
	mode: ColorMode,
	surface: SurfaceOverride
): RealisticBaseMeasures {
	const [backdrop] = listBackdrops(mode, surface);
	const backdrops = listBackdrops(mode, surface);
	const defaultInk = readDefaultColor(colorTokenName(`${tone.name}-ink`), mode);
	const soft: number[] = [];
	const hover: number[] = [];
	const active: number[] = [];
	const borders: number[] = [];
	const outside: number[] = [];
	const insideGains: number[] = [];
	const inside: number[] = [];
	const insideShortfalls: number[] = [];
	const hueDrifts: number[] = [];

	for (const base of BASES) {
		const derive = (role: string): OklabColor =>
			deriveTokenColor(
				colorTokenName(`${tone.name}-${role}`),
				mode,
				(baseName) => {
					if (baseName === colorTokenName(tone.name)) return base;
					const isSurface = ['surface', 'surface-overlay'].some(
						(role) => baseName === colorTokenName(role)
					);
					if (isSurface && surface !== undefined) return surface;
					return readDefaultColor(baseName, mode);
				}
			);
		const [softColor, hoverColor, activeColor] = SOFT_ROLES.map(derive);
		const distance = (tint: OklabColor): number =>
			deltaEOk(compositeOver(tint, backdrop), backdrop);
		soft.push(distance(softColor));
		hover.push(distance(hoverColor));
		active.push(distance(activeColor));
		borders.push(deltaEOk(derive('border'), backdrop));
		const baseHue = toOklch(base).hue;
		const isInsideWindow =
			measureHueDrift(baseHue, tone.defaultHue) < INK_FADE_DEGREES;
		for (const each of backdrops) {
			const fill = compositeOver(softColor, each);
			const ratio = getContrastRatio(derive('ink'), fill);
			if (!isInsideWindow) {
				outside.push(ratio);
				continue;
			}
			const defaultRatio = getContrastRatio(defaultInk, fill);
			inside.push(ratio);
			insideGains.push(ratio - defaultRatio);
			insideShortfalls.push(Math.min(defaultRatio, TEXT_CONTRAST) - ratio);
		}
		if (
			measureHueDrift(baseHue, tone.defaultHue) < FAR_FROM_DEFAULT_HUE_DEGREES
		) {
			continue;
		}
		for (const role of ['border', 'soft', 'ink']) {
			const derived = toOklch(derive(role));
			if (derived.chroma < MINIMUM_HUE_CHROMA) continue;
			hueDrifts.push(measureHueDrift(derived.hue, baseHue));
		}
	}

	return {
		softMinimum: Math.min(...soft),
		softActiveMaximum: Math.max(...active),
		isSoftGrowing: soft.every(
			(value, index) => value < hover[index] && hover[index] < active[index]
		),
		borderMinimum: Math.min(...borders),
		inkContrastOutsideWindow: Math.min(...outside),
		inkContrastShortfallInsideWindow: Math.max(...insideShortfalls),
		inkContrastInsideWindow: Math.min(...inside),
		inkContrastGainInsideWindow: Math.min(...insideGains),
		hueDriftMaximum: Math.max(...hueDrifts),
	};
}
