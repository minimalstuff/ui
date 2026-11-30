import { expect, test } from 'vitest';

import { classifyProperty } from '#scripts/style_property_classes';

test('should classify the properties the table names', () => {
	expect(classifyProperty('background-color')).toBe('color');
	expect(classifyProperty('border-top-color')).toBe('color');
	expect(classifyProperty('--un-ring-color')).toBe('color');
	expect(classifyProperty('border-top-left-radius')).toBe('radius');
	expect(classifyProperty('border-bottom-width')).toBe('border-width');
	expect(classifyProperty('box-shadow')).toBe('shadow');
	expect(classifyProperty('padding-inline-start')).toBe('spacing');
	expect(classifyProperty('font-size')).toBe('typography');
	expect(classifyProperty('transition-duration')).toBe('motion');
	expect(classifyProperty('backdrop-filter')).toBe('effect');
	expect(classifyProperty('max-height')).toBe('dimension');
	expect(classifyProperty('display')).toBe('structure');
	expect(classifyProperty('--ms-modal-width')).toBe('structure');
});

test('should return nothing for a property the table does not know', () => {
	expect(classifyProperty('made-up-property')).toBeUndefined();
	expect(classifyProperty('--un-something-new')).toBeUndefined();
});
