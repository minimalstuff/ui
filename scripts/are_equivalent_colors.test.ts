import { expect, test } from 'vitest';

import {
	areEquivalentColors,
	areEquivalentStyleValues,
} from '#scripts/are_equivalent_colors';

test('should treat the same colour in oklab and oklch as equivalent', () => {
	expect(
		areEquivalentColors(
			'oklab(0.21 -0.00316128 -0.0338527)',
			'oklch(0.21 0.034 264.665)'
		)
	).toBe(true);
});

test('should treat white in rgb and in oklab as equivalent', () => {
	expect(
		areEquivalentColors(
			'oklab(0.999994 0.0000455678 0.0000200868)',
			'rgb(255, 255, 255)'
		)
	).toBe(true);
});

test('should compare the alpha channel', () => {
	expect(
		areEquivalentColors(
			'oklab(0.62 -0.03 -0.21 / 0.1)',
			'oklab(0.62 -0.03 -0.21 / 0.2)'
		)
	).toBe(false);
});

test('should tell two different colours apart', () => {
	expect(
		areEquivalentColors(
			'oklch(0.707 0.165 254.624)',
			'oklch(0.809 0.105 251.813)'
		)
	).toBe(false);
});

test('should not consider a value that is not a colour as equivalent', () => {
	expect(areEquivalentColors('12px', '12px')).toBe(false);
});

test('should read a none component as zero', () => {
	expect(
		areEquivalentColors('oklab(0 none none / 0.6)', 'oklab(0 0 0 / 0.6)')
	).toBe(true);
});

test('should compare the colours inside a box-shadow list one by one', () => {
	expect(
		areEquivalentStyleValues(
			'oklab(0.623 -0.0378409 -0.210628) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px',
			'oklch(0.623 0.214 259.815) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px'
		)
	).toBe(true);
	expect(
		areEquivalentStyleValues(
			'oklch(0.623 0.214 259.815) 0px 0px 0px 2px',
			'oklch(0.623 0.214 259.815) 0px 0px 0px 4px'
		)
	).toBe(false);
});
