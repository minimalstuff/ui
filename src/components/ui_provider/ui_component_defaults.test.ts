import { describe, expect, expectTypeOf, test } from 'vitest';

import { type ButtonProps } from '#components/button/button_base';
import { type ButtonDefaults } from '#components/button/button_defaults';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

describe('UIComponentDefaults', () => {
	test('should accept an object declared with as const satisfies', () => {
		const COMPONENT_DEFAULTS = {
			Button: { size: 'sm', className: 'rounded-full', fullWidth: true },
		} as const satisfies UIComponentDefaults;

		expect(COMPONENT_DEFAULTS.Button.size).toBe('sm');
	});

	test('should accept the unstyled branch of a style union', () => {
		const COMPONENT_DEFAULTS = {
			Button: { unstyled: true, size: 'lg' },
		} as const satisfies UIComponentDefaults;

		expect(COMPONENT_DEFAULTS.Button.unstyled).toBe(true);
	});

	test('should reject a prop that is not an appearance or layout prop', () => {
		const withForbiddenProps: UIComponentDefaults[] = [
			{
				Button: {
					// @ts-expect-error a handler is not a default
					onClick: () => undefined,
				},
			},
			{
				Button: {
					// @ts-expect-error content is not a default
					children: 'Save',
				},
			},
			{
				Button: {
					// @ts-expect-error ARIA is not a default
					'aria-label': 'Save',
				},
			},
			{
				Button: {
					// @ts-expect-error identity is not a default
					id: 'save',
				},
			},
		];

		expect(withForbiddenProps).toHaveLength(4);
	});

	test('should reject style props next to unstyled true', () => {
		const mixed: UIComponentDefaults = {
			Button: {
				unstyled: true,
				// @ts-expect-error unstyled excludes variant
				variant: 'outline',
			},
		};

		expect(mixed).toBeDefined();
	});

	test('should reject a component that does not exist', () => {
		const unknown: UIComponentDefaults = {
			// @ts-expect-error not a component of the library
			Unknown: { size: 'sm' },
		};

		expect(unknown).toBeDefined();
	});

	test('should keep the props of a component assignable to its defaults', () => {
		expectTypeOf<ButtonProps>().toExtend<ButtonDefaults>();
	});

	test('should keep rejecting unstyled next to style props on an instance', () => {
		const mixed: ButtonProps = {
			children: 'x',
			unstyled: true,
			// @ts-expect-error the public union still excludes the mix
			variant: 'outline',
		};
		const valid: ButtonProps = {
			children: 'x',
			unstyled: false,
			variant: 'outline',
		};

		expect([mixed, valid]).toHaveLength(2);
	});

	test('should only allow strings on the class props', () => {
		const numeric: UIComponentDefaults = {
			Button: {
				// @ts-expect-error a class prop is a string
				className: 3,
			},
		};

		expect(numeric).toBeDefined();
	});
});
