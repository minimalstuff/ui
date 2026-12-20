import { describe, expect, it } from 'vitest';

import { getChangelogKindColor } from '#site/component_page/changelog_kind_color.ts';

describe('getChangelogKindColor', () => {
	it('should give each heading of the changelog its own colour', () => {
		const kinds = ['Added', 'Changed', 'Fixed', 'Deprecated', 'Removed'];

		const colors = kinds.map(getChangelogKindColor);

		expect(new Set(colors).size).toBe(kinds.length);
	});

	it('should fall back to neutral for a heading it does not know', () => {
		expect(getChangelogKindColor('Security')).toBe('neutral');
	});
});
