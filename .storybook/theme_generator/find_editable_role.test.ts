import { describe, expect, test } from 'vitest';

import { findEditableRole } from '#storybook/theme_generator/find_editable_role.ts';

describe('findEditableRole', () => {
	test.each([
		['primary-ink', 'primary'],
		['ink-muted', 'ink'],
		['ink-subtle', 'ink'],
		['selected-ink', 'selected'],
		['ink', 'ink'],
		['on-primary', 'on-primary'],
		['focus', 'focus'],
	])('should read %s as %s', (foreground, role) => {
		expect(findEditableRole(foreground)).toBe(role);
	});
});
