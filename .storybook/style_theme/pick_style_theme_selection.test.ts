import { describe, expect, test } from 'vitest';

import { pickStyleThemeSelection } from '#storybook/style_theme/pick_style_theme_selection.ts';

describe('pickStyleThemeSelection', () => {
	test('should keep what was requested outside a test run', () => {
		expect(
			pickStyleThemeSelection({ theme: 'warm', derive: 'off' }, false)
		).toEqual({ theme: 'warm', derive: 'off' });
	});

	test('should give the default theme in a test run, whatever was requested', () => {
		expect(
			pickStyleThemeSelection({ theme: 'warm', derive: 'off' }, true)
		).toEqual({ theme: 'default', derive: 'on' });
	});

	test('should fall back to the defaults for a value it does not know', () => {
		expect(
			pickStyleThemeSelection({ theme: 'neon', derive: undefined }, false)
		).toEqual({ theme: 'default', derive: 'on' });
	});
});
