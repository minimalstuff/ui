import { expect, test } from 'vitest';

import { renameGenericVariables } from '#theme/rename_generic_variables.ts';
import { UnmappedGenericVariableError } from '#theme/unmapped_generic_variable_error.ts';

test('should rename generic variables read by a utility to their contract name', () => {
	expect(
		renameGenericVariables(
			'padding:calc(var(--spacing) * 2);border-radius:var(--radius-md)'
		)
	).toBe(
		'padding:calc(var(--ms-spacing) * 2);border-radius:var(--ms-radius-md)'
	);
});

test('should rename typography variables to the contract names', () => {
	expect(
		renameGenericVariables(
			'font-size:var(--text-sm-fontSize);line-height:var(--text-sm-lineHeight);font-weight:var(--fontWeight-medium)'
		)
	).toBe(
		'font-size:var(--ms-font-size-sm);line-height:var(--ms-line-height-sm);font-weight:var(--ms-font-weight-medium)'
	);
});

test('should rename a generic colour variable to the colour token', () => {
	expect(renameGenericVariables('color:var(--colors-primary-hover)')).toBe(
		'color:var(--ms-color-primary-hover)'
	);
});

test('should rename a variable that is declared and one that is read in a preflight', () => {
	expect(
		renameGenericVariables(
			'html{font-family:var( --default-font-family, serif );--default-font-family:x}'
		)
	).toBe(
		'html{font-family:var( --ms-reset-font-family, serif );--ms-reset-font-family:x}'
	);
});

test('should keep --ms-* and --un-* variables as they are', () => {
	const css =
		'transform:translate(var(--un-translate-x), var(--ms-keyboard-inset))';

	expect(renameGenericVariables(css)).toBe(css);
});

test('should fail when a generic variable has no mapping', () => {
	expect(() => renameGenericVariables('color:var(--colors-blue-600)')).toThrow(
		UnmappedGenericVariableError
	);
});
