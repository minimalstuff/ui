import { expect, test } from 'vitest';

import { isComponentDimension } from '#node-scripts/component_dimensions.ts';

test('should accept the written widths of the panels and the toaster', () => {
	expect(isComponentDimension('dimension', '22.5rem')).toBe(true);
	expect(isComponentDimension('dimension', '22rem')).toBe(true);
});

test('should accept the hairline box of ms-sr-only only in its own property class', () => {
	expect(isComponentDimension('dimension', '1px')).toBe(true);
	expect(isComponentDimension('spacing', '-1px')).toBe(true);
	expect(isComponentDimension('spacing', '1px')).toBe(false);
});

test('should refuse any other free length', () => {
	expect(isComponentDimension('dimension', '30rem')).toBe(false);
	expect(isComponentDimension('border-width', '1px')).toBe(false);
});
