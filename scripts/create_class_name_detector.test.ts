import { beforeAll, expect, test } from 'vitest';

import {
	createClassNameDetector,
	type ClassNameDetector,
} from '#scripts/create_class_name_detector';

let detector: ClassNameDetector;

beforeAll(async () => {
	detector = await createClassNameDetector();
});

test('should generate a prefixed utility and recognise an unprefixed one as a utility only', async () => {
	expect(await detector.isGenerated('ms-p-2')).toBe(true);
	expect(await detector.isGenerated('p-2')).toBe(false);
	expect(await detector.isUtility('p-2')).toBe(true);
});

test('should recognise the variants and shortcuts of the library', async () => {
	expect(await detector.isGenerated('interactive:hover:ms-bg-primary')).toBe(
		true
	);
	expect(await detector.isGenerated('ms-scheme')).toBe(true);
});

test('should not generate a palette colour or a word that is not a utility', async () => {
	expect(await detector.isGenerated('ms-bg-blue-500')).toBe(false);
	expect(await detector.isUtility('Close')).toBe(false);
	expect(await detector.isUtility('dialog')).toBe(false);
});

test('should accept the marker and global classes without a utility', async () => {
	expect(await detector.isGenerated('ms-group')).toBe(true);
	expect(await detector.isGenerated('ms-tabs-panel-inner')).toBe(true);
});

test('should recognise icon classes by their shape', async () => {
	expect(await detector.isGenerated('ms-i-mdi-close')).toBe(true);
	expect(await detector.isUtility('i-mdi-close')).toBe(true);
	expect(await detector.isGenerated('i-mdi-close')).toBe(false);
});

test('should reject an arbitrary value that reads a variable outside the library', async () => {
	expect(await detector.isGenerated('ms-bg-[var(--theme-accent)]')).toBe(false);
});
