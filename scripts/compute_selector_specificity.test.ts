import { expect, test } from 'vitest';

import { computeSelectorSpecificity } from '#node-scripts/compute_selector_specificity.ts';

test('should count a class as one class', () => {
	expect(computeSelectorSpecificity('.ms-a')).toBe(1_000);
});

test('should count a pseudo-class like a class', () => {
	expect(computeSelectorSpecificity('.ms-a:hover')).toBe(2_000);
});

test('should count a pseudo-element like a type', () => {
	expect(computeSelectorSpecificity('.ms-a::placeholder')).toBe(1_001);
});

test('should read an escaped class name as one class', () => {
	expect(
		computeSelectorSpecificity('.focus\\:ms-border-transparent:focus')
	).toBe(2_000);
});

test('should count an attribute selector as a class', () => {
	expect(computeSelectorSpecificity('.a[aria-current=page]')).toBe(2_000);
});

test('should give :where() no weight and :not() its argument', () => {
	expect(computeSelectorSpecificity(':where(.a, .b)')).toBe(0);
	expect(computeSelectorSpecificity('.a:not([aria-disabled=true])')).toBe(
		2_000
	);
});

test('should give a type selector the lowest weight', () => {
	expect(computeSelectorSpecificity('button')).toBe(1);
	expect(computeSelectorSpecificity('.dark .a')).toBe(2_000);
});

test('should rank an id above any number of classes', () => {
	expect(computeSelectorSpecificity('#a')).toBeGreaterThan(
		computeSelectorSpecificity('.a.b.c.d.e.f.g.h')
	);
});
