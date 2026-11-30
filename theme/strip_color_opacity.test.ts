import { expect, test } from 'vitest';

import { stripColorOpacity } from '#theme/strip_color_opacity.ts';

test('should read a colour token directly instead of mixing it with an opacity variable', () => {
	expect(
		stripColorOpacity(
			'color-mix(in srgb, var(--colors-primary) var(--un-bg-opacity), transparent)'
		)
	).toBe('var(--colors-primary)');
});

test('should keep a mix with an explicit percentage', () => {
	const mix = 'color-mix(in srgb, var(--colors-primary) 50%, transparent)';

	expect(stripColorOpacity(mix)).toBe(mix);
});
