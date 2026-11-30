import { expect, test } from 'vitest';

import { findStaticClassViolations } from '#scripts/find_static_class_violations';
import { splitClassToken } from '#scripts/split_class_token';

test('should accept a prefixed utility with variants', () => {
	expect(findStaticClassViolations('hover:ms-bg-primary-hover')).toEqual([]);
	expect(findStaticClassViolations('-ms-translate-y-1/2')).toEqual([]);
	expect(findStaticClassViolations('!ms-p-2')).toEqual([]);
	expect(
		findStaticClassViolations('[&:not([aria-current=page]):hover]:ms-text-ink')
	).toEqual([]);
});

test('should report a utility without the prefix after its variants', () => {
	expect(findStaticClassViolations('p-2')).toEqual(['unprefixed']);
	expect(findStaticClassViolations('sm:p-2')).toEqual(['unprefixed']);
	expect(findStaticClassViolations('[color-scheme:light]')).toEqual([
		'unprefixed',
	]);
});

test('should report a dark variant even on a prefixed utility', () => {
	expect(findStaticClassViolations('dark:ms-bg-primary')).toEqual([
		'dark-variant',
	]);
});

test('should report a palette colour, prefixed or not', () => {
	expect(findStaticClassViolations('ms-text-gray-500')).toEqual([
		'palette-color',
	]);
	expect(findStaticClassViolations('border-blue-300')).toEqual([
		'unprefixed',
		'palette-color',
	]);
	expect(findStaticClassViolations('ms-bg-white')).toEqual(['palette-color']);
});

test('should report an opacity modifier on a colour utility only', () => {
	expect(findStaticClassViolations('ms-bg-primary/50')).toEqual([
		'opacity-modifier',
	]);
	expect(findStaticClassViolations('ms-ring-focus/[0.3]')).toEqual([
		'opacity-modifier',
	]);
	expect(findStaticClassViolations('ms-w-1/2')).toEqual([]);
	expect(findStaticClassViolations('ms-text-sm/6')).toEqual([]);
	expect(findStaticClassViolations('-ms-translate-x-1/2')).toEqual([]);
});

test('should keep a colon inside brackets in the utility when splitting', () => {
	expect(splitClassToken('sm:ms-[color-scheme:light]')).toEqual({
		variants: ['sm'],
		utility: 'ms-[color-scheme:light]',
	});
	expect(splitClassToken('has-[:focus-visible]:ms-ring-2')).toEqual({
		variants: ['has-[:focus-visible]'],
		utility: 'ms-ring-2',
	});
});

test('should report a group-aria or group-data variant, and accept the bracket form', () => {
	expect(findStaticClassViolations('group-aria-[current=page]:ms-p-2')).toEqual(
		['attribute-group-variant']
	);
	expect(findStaticClassViolations('group-data-[open]:ms-p-2')).toEqual([
		'attribute-group-variant',
	]);
	expect(
		findStaticClassViolations('group-[[aria-current=page]]:ms-p-2')
	).toEqual([]);
});

test('should accept the neutral role but report a neutral palette shade', () => {
	expect(findStaticClassViolations('ms-bg-neutral')).toEqual([]);
	expect(findStaticClassViolations('ms-bg-neutral-500')).toEqual([
		'palette-color',
	]);
});
