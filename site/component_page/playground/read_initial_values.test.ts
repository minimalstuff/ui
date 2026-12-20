import { describe, expect, it } from 'vitest';

import { readInitialValues } from '#site/component_page/playground/read_initial_values.ts';

describe('readInitialValues', () => {
	it('should start each control on the default of the component, or unset', () => {
		const values = readInitialValues(
			[
				{ kind: 'choice', prop: 'size', options: ['sm', 'md'] },
				{ kind: 'choice', prop: 'radius', options: ['none'] },
				{ kind: 'toggle', prop: 'loading' },
				{ kind: 'text', prop: 'children', initial: 'Save' },
				{ kind: 'text', prop: 'startIcon' },
			],
			{ size: 'md', loading: false }
		);

		expect(values).toEqual({
			size: 'md',
			radius: '',
			loading: false,
			children: 'Save',
			startIcon: '',
		});
	});
});
