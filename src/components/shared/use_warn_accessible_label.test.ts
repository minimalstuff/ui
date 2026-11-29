import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

import {
	startsWithVisibleLabel,
	useWarnAccessibleLabel,
} from '#components/shared/use_warn_accessible_label';

describe('startsWithVisibleLabel', () => {
	test('should return true when the accessible label starts with the label', () => {
		expect(startsWithVisibleLabel('Lu', 'Lundi')).toBe(true);
	});

	test('should return true when only the case differs', () => {
		expect(startsWithVisibleLabel('LU', 'lundi')).toBe(true);
	});

	test('should return true when the label ends with a period', () => {
		expect(startsWithVisibleLabel('Lun.', 'Lundi')).toBe(true);
	});

	test('should return false when the accessible label does not start with the label', () => {
		expect(startsWithVisibleLabel('Mo', 'Lundi')).toBe(false);
	});
});

describe('useWarnAccessibleLabel', () => {
	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllEnvs();
	});

	test('should warn once when the accessible label does not start with the label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		const { rerender } = renderHook(() =>
			useWarnAccessibleLabel('Mo', 'Lundi')
		);
		rerender();

		expect(warn).toHaveBeenCalledTimes(1);
	});

	test('should not warn when the accessible label starts with the label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		renderHook(() => useWarnAccessibleLabel('Lun.', 'Lundi'));

		expect(warn).not.toHaveBeenCalled();
	});

	test('should not warn when there is no accessible label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		renderHook(() => useWarnAccessibleLabel('Lu', undefined));

		expect(warn).not.toHaveBeenCalled();
	});

	test('should not warn when running in production', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		vi.stubEnv('NODE_ENV', 'production');

		renderHook(() => useWarnAccessibleLabel('Mo', 'Lundi'));

		expect(warn).not.toHaveBeenCalled();
	});
});
