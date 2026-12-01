import { expect, test } from 'vitest';

import { fromOklch } from '#theme/derive/from_oklch.ts';
import {
	measureRealisticBases,
	type SurfaceOverride,
	type TonePrototype,
} from '#theme/derive/measure_realistic_bases.ts';
import type { ColorMode } from '#theme/token_names.ts';

type Scenario = {
	readonly tone: TonePrototype;
	readonly mode: ColorMode;
	readonly surfaceLabel: string;
	readonly surface: SurfaceOverride;
};

const TONES: readonly TonePrototype[] = [
	{ name: 'primary', defaultHue: 262.9 },
	{ name: 'info', defaultHue: 262.9 },
	{ name: 'danger', defaultHue: 27.3 },
	{ name: 'success', defaultHue: 150.1 },
	{ name: 'warning', defaultHue: 66.4 },
];
const DEFAULT_SURFACES = 'default surfaces';
const SURFACES: readonly (readonly [ColorMode, string, SurfaceOverride])[] = [
	['light', DEFAULT_SURFACES, undefined],
	[
		'light',
		'cream surface',
		fromOklch({ lightness: 0.97, chroma: 0.02, hue: 85, alpha: 1 }),
	],
	['dark', DEFAULT_SURFACES, undefined],
	[
		'dark',
		'near-black surface',
		fromOklch({ lightness: 0.15, chroma: 0.01, hue: 280, alpha: 1 }),
	],
];
const MINIMUM_SOFT_DISTANCE = 0.01;
const MAXIMUM_SOFT_DISTANCE: Readonly<Record<ColorMode, number>> = {
	light: 0.15,
	dark: 0.22,
};
const MINIMUM_BORDER_DISTANCE = 0.05;
const MINIMUM_TEXT_CONTRAST = 4.5;
const CONTRAST_TOLERANCE = 0.005;
const MAXIMUM_HUE_DRIFT_DEGREES = 12;

const SCENARIOS: readonly Scenario[] = TONES.flatMap((tone) =>
	SURFACES.map(([mode, surfaceLabel, surface]) => ({
		tone,
		mode,
		surfaceLabel,
		surface,
	}))
);
const CASES = SCENARIOS.map(
	(scenario) =>
		[
			scenario.tone.name,
			scenario.mode,
			scenario.surfaceLabel,
			measureRealisticBases(scenario.tone, scenario.mode, scenario.surface),
		] as const
);

test.each(CASES)(
	'should keep the %s soft fills a distinguishable tint of the surface in %s mode, %s',
	(_tone, mode, _surface, measures) => {
		expect(measures.softMinimum).toBeGreaterThanOrEqual(MINIMUM_SOFT_DISTANCE);
		expect(measures.softActiveMaximum).toBeLessThanOrEqual(
			MAXIMUM_SOFT_DISTANCE[mode]
		);
	}
);

test.each(CASES)(
	'should move the %s soft, soft-hover and soft-active away from the surface in %s mode, %s',
	(_tone, _mode, _surface, measures) => {
		expect(measures.isSoftGrowing).toBe(true);
	}
);

test.each(CASES)(
	'should keep the %s border away from the surface in %s mode, %s',
	(_tone, _mode, _surface, measures) => {
		expect(measures.borderMinimum).toBeGreaterThanOrEqual(
			MINIMUM_BORDER_DISTANCE
		);
	}
);

test.each(CASES)(
	'should keep the %s ink at 4.5:1 on its soft fill in %s mode, %s, outside the window around the default hue',
	(_tone, _mode, _surface, measures) => {
		expect(measures.inkContrastOutsideWindow).toBeGreaterThanOrEqual(
			MINIMUM_TEXT_CONTRAST
		);
	}
);

test.each(CASES)(
	'should keep the %s ink inside the window around the default hue at 4.5:1 or what the default ink gives in %s mode, %s',
	(_tone, _mode, _surface, measures) => {
		expect(measures.inkContrastShortfallInsideWindow).toBeLessThanOrEqual(
			CONTRAST_TOLERANCE
		);
	}
);

test.each(
	CASES.filter(([, , surfaceLabel]) => surfaceLabel === DEFAULT_SURFACES)
)(
	'should keep the hue of the %s border, soft fill and ink within 12 degrees of a far base in %s mode, %s',
	(_tone, _mode, _surface, measures) => {
		expect(measures.hueDriftMaximum).toBeLessThanOrEqual(
			MAXIMUM_HUE_DRIFT_DEGREES
		);
	}
);
