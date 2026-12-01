import { describe, expect, expectTypeOf, test } from 'vitest';

import {
	type ClassPropName,
	isClassPropName,
} from '#components/ui_provider/class_prop_name';

describe('isClassPropName', () => {
	test.each([
		'className',
		'panelClassName',
		'tabListClassName',
		'closeButtonClassName',
		'wrapperClassName',
	])('should treat %s as a class prop', (propName) => {
		expect(isClassPropName(propName)).toBe(true);
	});

	test.each([
		'size',
		'classNames',
		'ClassNameSuffix',
		'classname',
		'panelClassname',
		'class',
		'variant',
		'',
	])('should not treat %s as a class prop', (propName) => {
		expect(isClassPropName(propName)).toBe(false);
	});

	test('should agree with the type-level rule', () => {
		expectTypeOf<'className'>().toExtend<ClassPropName>();
		expectTypeOf<'panelClassName'>().toExtend<ClassPropName>();
		expectTypeOf<'size'>().not.toExtend<ClassPropName>();
		expectTypeOf<'classNames'>().not.toExtend<ClassPropName>();
	});
});
