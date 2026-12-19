import { expect, test } from 'vitest';

import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { colorTokenName, type ColorMode } from '#theme/token_names.ts';

const MINIMUM_TEXT_CONTRAST = 4.5;
const MINIMUM_STATE_CONTRAST = 3;
const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

const TEXT_ON_FILL_PAIRS = [
	['on-selected', 'selected'],
	['on-neutral', 'neutral'],
	['on-neutral', 'neutral-hover'],
	['on-primary', 'primary'],
	['on-primary', 'primary-hover'],
] as const;

const STATE_ON_SURFACE_PAIRS = [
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
		STATE_ON_SURFACE_PAIRS.map(
			([state, surface]) => [state, surface, mode] as const
		)
	)
)(
	'should keep %s visible on %s in the default %s theme',
	(stateRole, surfaceRole, mode) => {
		const ratio = getContrastRatio(
			readThemeColor(stateRole, mode),
			readThemeColor(surfaceRole, mode)
		);

		expect(ratio).toBeGreaterThanOrEqual(MINIMUM_STATE_CONTRAST);
	}
);
