import { expect, test } from 'vitest';

import { DERIVE_SUPPORTS_GUARD } from '#theme/derive/derive_supports_guard.ts';
import { renderChannel } from '#theme/derive/render_channel.ts';
import { renderDerivation } from '#theme/derive/render_derivation.ts';

const readSource = (tokenName: string): string => `var(${tokenName})`;

test('should write an untouched channel as its keyword', () => {
	expect(renderChannel('l', {})).toBe('l');
});

test('should write a shifted channel in calc()', () => {
	expect(renderChannel('l', { offset: -0.058 })).toBe('calc(l - 0.058)');
});

test('should write a scaled channel in calc()', () => {
	expect(renderChannel('c', { scale: 0.812 })).toBe('calc(c * 0.812)');
});

test('should hold a channel between a minimum and a maximum', () => {
	expect(
		renderChannel('l', {
			scale: -1000,
			offset: 583,
			minimum: 0.21,
			maximum: 0.967,
		})
	).toBe('min(max(l * -1000 + 583, 0.21), 0.967)');
});

test('should write a maximum alone as min()', () => {
	expect(renderChannel('l', { maximum: 0.488 })).toBe('min(l, 0.488)');
});

test('should write a relative colour with its hue offset and alpha', () => {
	expect(
		renderDerivation(
			{
				kind: 'relative',
				source: '--a',
				lightness: { offset: 0.077 },
				chroma: { scale: 0.873 },
				hueShift: { offset: -11.1, center: 262.9 },
				alpha: 0.1,
			},
			readSource
		)
	).toBe(
		'oklch(from var(--a) calc(l + 0.077) calc(c * 0.873) calc(h - 11.1 * max(0, 1 - max(h - 262.9, 262.9 - h) / 40)) / 0.1)'
	);
});

test('should write a mix over transparent and over a token', () => {
	const mix = { kind: 'mix', source: '--a', amount: 6.5 } as const;

	expect(renderDerivation({ ...mix, into: 'transparent' }, readSource)).toBe(
		'color-mix(in oklab, var(--a) 6.5%, transparent)'
	);
	expect(renderDerivation({ ...mix, into: '--s' }, readSource)).toBe(
		'color-mix(in oklab, var(--a) 6.5%, var(--s))'
	);
});

test('should write a mix of a pre-adjusted source', () => {
	expect(
		renderDerivation(
			{
				kind: 'mix',
				source: '--a',
				amount: 58,
				into: '--s',
				adjust: {
					lightness: { constant: 0.67 },
					chroma: { scale: 0.735, maximum: 0.18 },
				},
			},
			readSource
		)
	).toBe(
		'color-mix(in oklab, oklch(from var(--a) 0.67 min(c * 0.735, 0.18) h) 58%, var(--s))'
	);
});

test('should write an alias as the token it follows', () => {
	expect(renderDerivation({ kind: 'alias', source: '--a' }, readSource)).toBe(
		'var(--a)'
	);
});

test('should guard on a relative colour with calc() on a channel', () => {
	expect(DERIVE_SUPPORTS_GUARD).toMatch(/oklch\(from red [^)]*calc\(l/);
});
