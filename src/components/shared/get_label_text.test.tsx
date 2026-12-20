import { describe, expect, test } from 'vitest';

import { getLabelText } from '#components/shared/get_label_text';

describe('getLabelText', () => {
	test('should return a string as it is', () => {
		expect(getLabelText('Inbox')).toBe('Inbox');
	});

	test('should join the text of nested elements', () => {
		expect(
			getLabelText(
				<>
					Unread <strong>mail</strong>
				</>
			)
		).toBe('Unread mail');
	});

	test('should ignore booleans, null and undefined', () => {
		expect(getLabelText([null, undefined, false, 'Docs'])).toBe('Docs');
	});

	test('should read a number as text', () => {
		expect(getLabelText(42)).toBe('42');
	});
});
