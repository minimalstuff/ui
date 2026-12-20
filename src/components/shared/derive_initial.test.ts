import { describe, expect, test } from 'vitest';

import { deriveInitial } from '#components/shared/derive_initial';

describe('deriveInitial', () => {
	test('should uppercase the first letter', () => {
		expect(deriveInitial('sonny')).toBe('S');
	});

	test('should skip leading whitespace', () => {
		expect(deriveInitial('   sonny')).toBe('S');
	});

	test('should keep a multi-code-point grapheme whole', () => {
		expect(deriveInitial('👋🏽 Sonny')).toBe('👋🏽');
	});

	test('should return an empty string for a blank text', () => {
		expect(deriveInitial('   ')).toBe('');
	});
});
