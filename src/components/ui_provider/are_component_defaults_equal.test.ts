import { describe, expect, test } from 'vitest';

import { areComponentDefaultsEqual } from '#components/ui_provider/are_component_defaults_equal';

describe('areComponentDefaultsEqual', () => {
	test('should be equal for the very same object', () => {
		const defaults = { Button: { size: 'sm' as const } };

		expect(areComponentDefaultsEqual(defaults, defaults)).toBe(true);
	});

	test('should be equal for a fresh inline object with the same content', () => {
		expect(
			areComponentDefaultsEqual(
				{ Button: { size: 'sm', className: 'a' } },
				{ Button: { size: 'sm', className: 'a' } }
			)
		).toBe(true);
	});

	test('should be equal whatever the order of the keys', () => {
		expect(
			areComponentDefaultsEqual(
				{ Button: { size: 'sm', fullWidth: true } },
				{ Button: { fullWidth: true, size: 'sm' } }
			)
		).toBe(true);
	});

	test('should differ when a prop value changes', () => {
		expect(
			areComponentDefaultsEqual(
				{ Button: { size: 'sm' } },
				{ Button: { size: 'lg' } }
			)
		).toBe(false);
	});

	test('should differ when a prop is added', () => {
		expect(
			areComponentDefaultsEqual(
				{ Button: { size: 'sm' } },
				{ Button: { size: 'sm', fullWidth: true } }
			)
		).toBe(false);
	});

	test('should differ when a component is added or removed', () => {
		expect(areComponentDefaultsEqual({ Button: { size: 'sm' } }, {})).toBe(
			false
		);
	});

	test('should differ when one side is undefined', () => {
		expect(areComponentDefaultsEqual(undefined, { Button: {} })).toBe(false);
		expect(areComponentDefaultsEqual({ Button: {} }, undefined)).toBe(false);
		expect(areComponentDefaultsEqual(undefined, undefined)).toBe(true);
	});
});
