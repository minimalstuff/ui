import { describe, expect, test } from 'vitest';

import { buildTokenMap } from '#node-scripts/build_token_map.ts';
import { findUnreadTokens } from '#node-scripts/find_unread_tokens.ts';
import type { Token } from '#theme/token_types.ts';

const TOKENS: readonly Token[] = [
	{
		type: 'value',
		family: 'radius',
		kind: 'contract',
		name: '--ms-radius-md',
		value: '0.375rem',
		description: '',
	},
	{
		type: 'value',
		family: 'radius',
		kind: 'contract',
		name: '--ms-radius-control',
		value: 'var(--ms-radius-md)',
		description: '',
	},
	{
		type: 'value',
		family: 'spacing',
		kind: 'contract',
		name: '--ms-spacing',
		value: '0.25rem',
		description: '',
	},
	{
		type: 'listed',
		family: 'component',
		kind: 'runtime',
		name: '--ms-keyboard-inset',
		component: 'Modal',
		description: '',
	},
];

describe('buildTokenMap', () => {
	test('should map a token to the slots and properties that read it', () => {
		const tokenMap = buildTokenMap(
			[['button', 'border-radius', '--ms-radius-control']],
			TOKENS
		);

		expect(tokenMap['--ms-radius-control']).toEqual({
			button: ['border-radius'],
		});
	});

	test('should count a token read through the value of another token', () => {
		const tokenMap = buildTokenMap(
			[['button', 'border-radius', '--ms-radius-control']],
			TOKENS
		);

		expect(tokenMap['--ms-radius-md']).toEqual({ button: ['border-radius'] });
	});
});

describe('findUnreadTokens', () => {
	test('should name a token no slot reads', () => {
		const tokenMap = buildTokenMap(
			[['button', 'border-radius', '--ms-radius-control']],
			TOKENS
		);

		expect(findUnreadTokens(tokenMap, TOKENS)).toEqual(['--ms-spacing']);
	});

	test('should not ask a slot to read a runtime variable', () => {
		expect(findUnreadTokens({}, TOKENS)).not.toContain('--ms-keyboard-inset');
	});
});
