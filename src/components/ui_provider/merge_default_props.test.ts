import { describe, expect, test } from 'vitest';

import { mergeDefaultProps } from '#components/ui_provider/merge_default_props';

describe('mergeDefaultProps', () => {
	test('should let a defined instance prop win over a default', () => {
		const merged = mergeDefaultProps({ size: 'sm' }, { size: 'lg' });

		expect(merged).toEqual({ size: 'lg' });
	});

	test('should keep the default when the instance prop is undefined', () => {
		const merged = mergeDefaultProps({ size: 'sm' }, { size: undefined });

		expect(merged.size).toBe('sm');
	});

	test('should keep a default the instance does not mention', () => {
		const merged = mergeDefaultProps({ size: 'sm', variant: 'outline' }, {});

		expect(merged).toEqual({ size: 'sm', variant: 'outline' });
	});

	test('should keep an instance prop that has no default', () => {
		const merged = mergeDefaultProps({}, { size: 'lg' });

		expect(merged).toEqual({ size: 'lg' });
	});

	test('should let a false instance prop win over a true default', () => {
		const merged = mergeDefaultProps({ unstyled: true }, { unstyled: false });

		expect(merged.unstyled).toBe(false);
	});

	test('should let a falsy instance prop win over a default', () => {
		const merged = mergeDefaultProps(
			{ count: 3, label: 'x' },
			{ count: 0, label: '' }
		);

		expect(merged).toEqual({ count: 0, label: '' });
	});

	test('should concatenate className with the default first', () => {
		const merged = mergeDefaultProps(
			{ className: 'from-provider' },
			{ className: 'from-instance' }
		);

		expect(merged.className).toBe('from-provider from-instance');
	});

	test('should concatenate every prop that ends in ClassName', () => {
		const merged = mergeDefaultProps(
			{ panelClassName: 'a', tabListClassName: 'c' },
			{ panelClassName: 'b', tabListClassName: 'd' }
		);

		expect(merged).toEqual({ panelClassName: 'a b', tabListClassName: 'c d' });
	});

	test('should keep the default class when the instance class is undefined', () => {
		const merged = mergeDefaultProps(
			{ className: 'from-provider' },
			{ className: undefined }
		);

		expect(merged.className).toBe('from-provider');
	});

	test('should keep the default class when the instance class is empty', () => {
		const merged = mergeDefaultProps(
			{ className: 'from-provider' },
			{ className: '' }
		);

		expect(merged.className).toBe('from-provider');
	});

	test('should replace a non class prop that merely contains the word class', () => {
		const merged = mergeDefaultProps({ classNames: 'a' }, { classNames: 'b' });

		expect(merged.classNames).toBe('b');
	});

	test('should not mutate the defaults nor the props', () => {
		const defaults = { size: 'sm', className: 'a' };
		const props = { size: 'lg', className: 'b' };

		mergeDefaultProps(defaults, props);

		expect(defaults).toEqual({ size: 'sm', className: 'a' });
		expect(props).toEqual({ size: 'lg', className: 'b' });
	});

	test('should keep the children and the ref of the instance', () => {
		const ref = { current: null };
		const merged = mergeDefaultProps(
			{ size: 'sm' },
			{ children: 'Hello', ref }
		);

		expect(merged.children).toBe('Hello');
		expect(merged.ref).toBe(ref);
	});
});
