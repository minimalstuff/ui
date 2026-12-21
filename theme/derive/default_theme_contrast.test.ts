import { expect, test } from 'vitest';

import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { colorTokenName, type ColorMode } from '#theme/token_names.ts';

const MINIMUM_TEXT_CONTRAST = 4.5;
const MINIMUM_STATE_CONTRAST = 3;
const MINIMUM_NEIGHBOUR_LUMINOSITY_STEP = 0.1;
const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

const TEXT_ON_FILL_PAIRS = [
	['on-neutral', 'neutral'],
	['on-neutral', 'neutral-hover'],
	['on-primary', 'primary'],
	['on-primary', 'primary-hover'],
] as const;

const AVATAR_POSITIONS = [1, 2, 3, 4, 5, 6] as const;

const STATE_PAIRS = [
	['on-selected', 'selected'],
	['selected', 'surface'],
	['selected', 'surface-overlay'],
] as const;

function readThemeColor(roleName: string, mode: ColorMode): OklabColor {
	return deriveTokenColor(colorTokenName(roleName), mode, (baseName) =>
		readDefaultColor(baseName, mode)
	);
}

test.each(
	COLOR_MODES.flatMap((mode) =>
		TEXT_ON_FILL_PAIRS.map(([text, fill]) => [text, fill, mode] as const)
	)
)(
	'should keep %s readable on %s in the default %s theme',
	(textRole, fillRole, mode) => {
		const ratio = getContrastRatio(
			readThemeColor(textRole, mode),
			readThemeColor(fillRole, mode)
		);

		expect(ratio).toBeGreaterThanOrEqual(MINIMUM_TEXT_CONTRAST);
	}
);

test.each(
	COLOR_MODES.flatMap((mode) =>
		STATE_PAIRS.map(([mark, ground]) => [mark, ground, mode] as const)
	)
)(
	'should keep %s visible on %s in the default %s theme',
	(markRole, groundRole, mode) => {
		const ratio = getContrastRatio(
			readThemeColor(markRole, mode),
			readThemeColor(groundRole, mode)
		);

		expect(ratio).toBeGreaterThanOrEqual(MINIMUM_STATE_CONTRAST);
	}
);

test.each(COLOR_MODES)(
	'should keep the unchecked Switch thumb visible on its track in the default %s theme',
	(mode) => {
		const ratio = getContrastRatio(
			readThemeColor('on-selected', mode),
			readThemeColor('neutral-strong', mode)
		);

		expect(ratio).toBeGreaterThanOrEqual(MINIMUM_STATE_CONTRAST);
	}
);

test.each(
	COLOR_MODES.flatMap((mode) =>
		AVATAR_POSITIONS.map((position) => [position, mode] as const)
	)
)(
	'should keep the text of automatic avatar colour %i readable in the default %s theme',
	(position, mode) => {
		const ratio = getContrastRatio(
			readThemeColor(`on-avatar-${position}`, mode),
			readThemeColor(`avatar-${position}`, mode)
		);

		expect(ratio).toBeGreaterThanOrEqual(MINIMUM_TEXT_CONTRAST);
	}
);

test.each(COLOR_MODES)(
	'should alternate the luminosity of neighbouring automatic avatar colours in the default %s theme',
	(mode) => {
		const luminosities = AVATAR_POSITIONS.map(
			(position) => readThemeColor(`avatar-${position}`, mode).lightness
		);
		const steps = luminosities
			.slice(1)
			.map((luminosity, index) => Math.abs(luminosity - luminosities[index]));

		expect(Math.min(...steps)).toBeGreaterThanOrEqual(
			MINIMUM_NEIGHBOUR_LUMINOSITY_STEP
		);
	}
);
