import { describe, expect, test } from 'vitest';

import {
	matchesHook,
	matchesToken,
} from '#storybook/theme_reference/matches_filter.ts';
import type {
	ReferenceHook,
	ReferenceToken,
} from '#theme/reference/theme_reference_types.ts';

const TOKEN: ReferenceToken = {
	name: '--ms-color-primary-hover',
	nature: 'derived',
	group: 'primary',
	isColor: true,
	isIcon: false,
	light: 'oklch(48.8% 0.243 264.376)',
	dark: 'oklch(48.8% 0.243 264.376)',
	description: 'Hover of the solid fill.',
	slots: ['button', 'icon-button'],
};

const HOOK: ReferenceHook = {
	name: '--ms-kbd-bg',
	fallback: 'var(--ms-color-neutral-soft)',
	description: 'Background of a key cap.',
};

describe('matchesToken', () => {
	test('should match everything for an empty query', () => {
		expect(matchesToken(TOKEN, '  ')).toBe(true);
	});

	test.each(['HOVER', 'derived', 'icon-button', '264.376', 'solid fill'])(
		'should match the query %s in a field of the token',
		(query) => {
			expect(matchesToken(TOKEN, query)).toBe(true);
		}
	);

	test('should require every word of the query', () => {
		expect(matchesToken(TOKEN, 'hover checkbox')).toBe(false);
	});

	test('should not search the data URI of an icon', () => {
		const icon = { ...TOKEN, isIcon: true, light: "url('data:svg xml')" };

		expect(matchesToken(icon, 'data')).toBe(false);
	});
});

describe('matchesHook', () => {
	test('should match the component, the fallback and the description', () => {
		expect(matchesHook(HOOK, 'Kbd', 'kbd')).toBe(true);
		expect(matchesHook(HOOK, 'Kbd', 'neutral-soft')).toBe(true);
		expect(matchesHook(HOOK, 'Kbd', 'key cap')).toBe(true);
		expect(matchesHook(HOOK, 'Kbd', 'modal')).toBe(false);
	});
});
