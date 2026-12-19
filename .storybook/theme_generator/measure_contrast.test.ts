import { describe, expect, test } from 'vitest';

import { measureContrast } from '#storybook/theme_generator/measure_contrast.ts';
import { EMPTY_THEME } from '#storybook/theme_generator/theme_declarations.ts';

describe('measureContrast', () => {
	test('should measure the stock theme in both modes', () => {
		const measures = measureContrast(EMPTY_THEME);

		expect(new Set(measures.map(({ mode }) => mode))).toEqual(
			new Set(['light', 'dark'])
		);
	});

	test('should mark a pair too low when its ratio is under its minimum', () => {
		const measures = measureContrast(EMPTY_THEME);

		expect(
			measures.every(
				({ isTooLow, ratio, minimum }) => isTooLow === ratio < minimum
			)
		).toBe(true);
	});

	test('should report no contrast issue for the stock theme in either mode', () => {
		const failing = measureContrast(EMPTY_THEME).filter(
			({ isTooLow }) => isTooLow
		);

		expect(failing).toEqual([]);
	});

	test('should flag a light ink that barely differs from the surface', () => {
		const theme = new Map([['--ms-light-color-ink', '#e5e5e5']]);

		const failing = measureContrast(theme).filter(
			({ isTooLow, mode }) => isTooLow && mode === 'light'
		);

		expect(failing.some(({ foreground }) => foreground === 'ink')).toBe(true);
	});

	test('should return no measure when a colour is not one the library reads', () => {
		const theme = new Map([['--ms-light-color-primary', '#0f76']]);

		expect(measureContrast(theme)).toEqual([]);
	});
});
