// @vitest-environment node
import { describe, expect, test } from 'vitest';

import { startThemeSync } from '#stores/theme_store/theme_store';

describe('startThemeSync on the server', () => {
	test('should return a cleanup function and do nothing', () => {
		const stopThemeSync = startThemeSync();

		expect(typeof stopThemeSync).toBe('function');
		expect(() => stopThemeSync()).not.toThrow();
	});

	test('should return a function again when called twice', () => {
		startThemeSync();

		expect(typeof startThemeSync()).toBe('function');
	});
});
