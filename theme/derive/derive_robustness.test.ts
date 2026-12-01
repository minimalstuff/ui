import { expect, test } from 'vitest';

import { buildAdversarialBases } from '#theme/derive/build_adversarial_bases.ts';
import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deltaEOk } from '#theme/derive/delta_e_ok.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { colorTokenName, type ColorMode } from '#theme/token_names.ts';

const MINIMUM_TEXT_CONTRAST = 4.5;
const MINIMUM_STATE_DISTANCE = 0.01;
const ACCENT_TONES = ['primary', 'info', 'danger', 'success', 'warning'];
const ALL_TONES = [...ACCENT_TONES, 'neutral'];
const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];
const MINIMUM_LIGHTNESS = 0.1;
const MAXIMUM_LIGHTNESS = 0.95;

const BASES = buildAdversarialBases();

function readWithBase(
	tone: string,
	base: Readonly<OklabColor>,
	mode: ColorMode
): (baseName: string) => OklabColor {
	return (baseName) =>
		baseName === colorTokenName(tone) ? base : readDefaultColor(baseName, mode);
}

function isFiniteColor(color: Readonly<OklabColor>): boolean {
	return [color.lightness, color.a, color.b, color.alpha].every(
		Number.isFinite
	);
}

test.each(
	ACCENT_TONES.flatMap((tone) =>
		COLOR_MODES.map((mode) => [tone, mode] as const)
	)
)(
	'should keep the %s ink readable on the surface in %s mode whatever the base',
	(tone, mode) => {
		const surface = readDefaultColor(colorTokenName('surface'), mode);

		const ratios = BASES.map((base) =>
			getContrastRatio(
				deriveTokenColor(
					colorTokenName(`${tone}-ink`),
					mode,
					readWithBase(tone, base, mode)
				),
				surface
			)
		);

		expect(Math.min(...ratios)).toBeGreaterThanOrEqual(MINIMUM_TEXT_CONTRAST);
	}
);

test.each(COLOR_MODES)(
	'should derive valid colours from every adversarial base of every tone in %s mode',
	(mode) => {
		const derivedNames = TOKEN_MANIFEST.filter(
			(token) => token.type === 'color' && token.origin === 'derived'
		).map(({ name }) => name);
		const colors = ALL_TONES.flatMap((tone) =>
			BASES.flatMap((base) =>
				derivedNames.map((name) =>
					deriveTokenColor(name, mode, readWithBase(tone, base, mode))
				)
			)
		);

		expect(colors.every(isFiniteColor)).toBe(true);
	}
);

test.each(
	ALL_TONES.flatMap((tone) =>
		COLOR_MODES.flatMap((mode) =>
			(['hover', 'active'] as const).map(
				(state) => [tone, mode, state] as const
			)
		)
	)
)(
	'should make the %s %s state differ from its base in %s mode',
	(tone, mode, state) => {
		const moderateBases = BASES.filter(
			({ lightness }) =>
				lightness >= MINIMUM_LIGHTNESS && lightness <= MAXIMUM_LIGHTNESS
		);

		const distances = moderateBases.map((base) =>
			deltaEOk(
				base,
				deriveTokenColor(
					colorTokenName(`${tone}-${state}`),
					mode,
					readWithBase(tone, base, mode)
				)
			)
		);

		expect(Math.min(...distances)).toBeGreaterThan(MINIMUM_STATE_DISTANCE);
	}
);
