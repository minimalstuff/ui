import { expect, test } from 'vitest';

import { shiftHue } from '#theme/derive/shift_hue.ts';

const SHIFT = { offset: 30, center: 100 };

test('should shift the hue of the default base by the whole offset', () => {
	expect(shiftHue(100, SHIFT)).toBe(130);
});

test('should shift half as much a hue 20 degrees from the default', () => {
	expect(shiftHue(120, SHIFT)).toBe(135);
	expect(shiftHue(80, SHIFT)).toBe(95);
});

test('should leave alone a hue 40 degrees or more from the default', () => {
	expect(shiftHue(140, SHIFT)).toBe(140);
	expect(shiftHue(20, SHIFT)).toBe(20);
});

test('should leave the hue as it is without a shift', () => {
	expect(shiftHue(77, undefined)).toBe(77);
});
