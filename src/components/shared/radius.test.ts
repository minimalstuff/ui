import { expect, test } from 'vitest';

import { getPanelRadiusClass, getRadiusClass } from '#components/shared/radius';

test('should read the family class when the radius is absent', () => {
	expect(getRadiusClass(undefined, 'control')).toBe('ms-rounded-control');
	expect(getRadiusClass(undefined, 'pill')).toBe('ms-rounded-pill');
});

test('should read the scale class of an explicit radius, whatever the family', () => {
	expect(getRadiusClass('xl', 'control')).toBe('ms-rounded-xl');
	expect(getRadiusClass('none', 'pill')).toBe('ms-rounded-none');
	expect(getRadiusClass('full', 'control')).toBe('ms-rounded-full');
});

test('should cap an explicit full radius at lg on a panel and keep the family otherwise', () => {
	expect(getPanelRadiusClass('full', 'panel')).toBe('ms-rounded-lg');
	expect(getPanelRadiusClass('md', 'panel')).toBe('ms-rounded-md');
	expect(getPanelRadiusClass(undefined, 'panel')).toBe('ms-rounded-panel');
});
