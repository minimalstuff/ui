import { describe, expect, test } from 'vitest';

import { buildTokenSlots } from '#node-scripts/build_token_slots.ts';
import { findStaleTokenSlots } from '#node-scripts/find_stale_token_slots.ts';
import { splitSlots } from '#node-scripts/split_slots.ts';

describe('buildTokenSlots', () => {
	test('should list the sorted slots of each token on one line and drop the properties', () => {
		const tokenSlots = buildTokenSlots({
			'--ms-radius-control': {
				'input-field': ['border-radius'],
				button: ['border-radius', 'outline-offset'],
			},
		});

		expect(tokenSlots).toEqual({
			'--ms-radius-control': 'button input-field',
		});
	});

	test('should leave out the elements that have no slot, and a token only they read', () => {
		const tokenSlots = buildTokenSlots({
			'--ms-border-width': { '(no slot)': ['border-width'], card: ['x'] },
			'--ms-spacing': { '(no slot)': ['padding'] },
		});

		expect(tokenSlots).toEqual({ '--ms-border-width': 'card' });
	});
});

describe('splitSlots', () => {
	test('should split a line into slot names and give none for a missing token', () => {
		expect(splitSlots('button card')).toEqual(['button', 'card']);
		expect(splitSlots(undefined)).toEqual([]);
	});
});

describe('findStaleTokenSlots', () => {
	const COMMITTED = {
		'--ms-radius-control': 'button input-field',
		'--ms-spacing': 'button',
	};

	test('should find nothing when the committed slots are what was measured', () => {
		expect(findStaleTokenSlots(COMMITTED, { ...COMMITTED })).toEqual([]);
	});

	test('should name a token whose slots changed, one that is missing and one that is gone', () => {
		const measured = {
			'--ms-radius-control': 'button',
			'--ms-radius-floating': 'menu-panel',
		};

		expect(findStaleTokenSlots(COMMITTED, measured)).toEqual([
			'--ms-radius-control is read by other slots',
			'--ms-radius-floating is missing',
			'--ms-spacing is no longer read',
		]);
	});
});
