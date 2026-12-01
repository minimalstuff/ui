import { describe, expect, test } from 'vitest';

import { filterReference } from '#storybook/theme_reference/filter_reference.ts';
import type {
	ReferenceToken,
	ThemeReference,
} from '#theme/reference/theme_reference_types.ts';

function buildToken(name: string): ReferenceToken {
	return {
		name,
		nature: 'plain',
		isColor: false,
		isIcon: false,
		light: '1px',
		description: '',
		slots: [],
	};
}

const REFERENCE: ThemeReference = {
	sections: [
		{ id: 'radius', label: 'Radii', tokens: [buildToken('--ms-radius-md')] },
		{
			id: 'border',
			label: 'Borders',
			tokens: [buildToken('--ms-border-width')],
		},
	],
	hookGroups: [
		{
			component: 'Kbd',
			hooks: [{ name: '--ms-kbd-bg', fallback: 'none', description: '' }],
		},
	],
};

describe('filterReference', () => {
	test('should keep everything for an empty query and count it', () => {
		const view = filterReference(REFERENCE, '');

		expect(view.sections).toHaveLength(2);
		expect(view.tokenCount).toBe(2);
		expect(view.hookCount).toBe(1);
	});

	test('should drop the sections and groups with no match', () => {
		const view = filterReference(REFERENCE, 'radius');

		expect(view.sections.map(({ id }) => id)).toEqual(['radius']);
		expect(view.hookGroups).toEqual([]);
		expect(view.tokenCount).toBe(1);
		expect(view.hookCount).toBe(0);
	});
});
