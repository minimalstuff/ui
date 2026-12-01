import { expect, test } from 'vitest';

import { listHookFallbacks } from '#scripts/list_hook_fallbacks';

test('should list the fallback of a hook read, with nested parentheses', () => {
	expect(listHookFallbacks('var(--ms-a, calc(var(--ms-spacing) * 6))')).toEqual(
		[{ hook: '--ms-a', fallback: 'calc(var(--ms-spacing) * 6)' }]
	);
});

test('should list a read nested in the fallback of another', () => {
	expect(listHookFallbacks('var(--ms-a, var(--ms-b, 0))')).toEqual([
		{ hook: '--ms-a', fallback: 'var(--ms-b, 0)' },
		{ hook: '--ms-b', fallback: '0' },
	]);
});

test('should skip a read without a fallback', () => {
	expect(listHookFallbacks('var(--ms-a)')).toEqual([]);
});

test('should find the fallback of a read inside color-mix', () => {
	expect(
		listHookFallbacks(
			'color-mix(in oklab, currentColor var(--ms-a, 25%), transparent)'
		)
	).toEqual([{ hook: '--ms-a', fallback: '25%' }]);
});
