import { describe, expect, test } from 'vitest';

import { mergeComponentDefaults } from '#components/ui_provider/merge_component_defaults';

describe('mergeComponentDefaults', () => {
	test('should keep the components only the parent configures', () => {
		const merged = mergeComponentDefaults(
			{ Button: { size: 'sm' } },
			{ IconButton: { size: 'lg' } }
		);

		expect(merged).toEqual({
			Button: { size: 'sm' },
			IconButton: { size: 'lg' },
		});
	});

	test('should merge the entries of a component both configure, per prop', () => {
		const merged = mergeComponentDefaults(
			{ Button: { size: 'sm', fullWidth: true } },
			{ Button: { size: 'lg' } }
		);

		expect(merged.Button).toEqual({ size: 'lg', fullWidth: true });
	});

	test('should concatenate the class props, parent first', () => {
		const merged = mergeComponentDefaults(
			{ Button: { className: 'parent' } },
			{ Button: { className: 'child' } }
		);

		expect(merged.Button?.className).toBe('parent child');
	});

	test('should not let an undefined child prop erase a parent default', () => {
		const merged = mergeComponentDefaults(
			{ Button: { size: 'sm' } },
			{ Button: { size: undefined } }
		);

		expect(merged.Button?.size).toBe('sm');
	});

	test('should not mutate the parent nor the child', () => {
		const parent = { Button: { size: 'sm' as const } };
		const child = { Button: { size: 'lg' as const } };

		mergeComponentDefaults(parent, child);

		expect(parent).toEqual({ Button: { size: 'sm' } });
		expect(child).toEqual({ Button: { size: 'lg' } });
	});

	test('should not let an undefined child entry erase the parent entry', () => {
		const merged = mergeComponentDefaults(
			{ Button: { size: 'sm' } },
			{ Button: undefined }
		);

		expect(merged.Button).toEqual({ size: 'sm' });
	});
});
