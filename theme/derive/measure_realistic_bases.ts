import { buildRealisticBases } from '#theme/derive/build_realistic_bases.ts';
import { compositeOver } from '#theme/derive/composite_over.ts';
import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deltaEOk } from '#theme/derive/delta_e_ok.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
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
	readonly inkContrastMinimum: number;
	readonly hueDriftMaximum: number;
};

const SOFT_ROLES = ['soft', 'soft-hover', 'soft-active'] as const;
const FAR_FROM_DEFAULT_HUE_DEGREES = 40;
const MINIMUM_HUE_CHROMA = 0.002;
const FULL_TURN_DEGREES = 360;
const HALF_TURN_DEGREES = 180;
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
	const soft: number[] = [];
	const hover: number[] = [];
	const active: number[] = [];
	const borders: number[] = [];
	const contrasts: number[] = [];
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
		for (const each of backdrops) {
			contrasts.push(
				getContrastRatio(derive('ink'), compositeOver(softColor, each))
			);
		}
		const baseHue = toOklch(base).hue;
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
		inkContrastMinimum: Math.min(...contrasts),
		hueDriftMaximum: Math.max(...hueDrifts),
	};
}
