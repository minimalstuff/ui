import { describe, expect, it } from 'vitest';

import { findComponentPath } from '#site/changelog/find_component_path.ts';

const NAMES = new Set(['Button', 'ConfirmModal']);

describe('findComponentPath', () => {
	it.each([
		['Button', '/ui/components/button'],
		['<Button>', '/ui/components/button'],
		['ConfirmModal', '/ui/components/confirm-modal'],
	])('should lead %s to its page', (code, path) => {
		expect(findComponentPath(code, NAMES, '/ui/')).toBe(path);
	});

	it.each(['size', 'Toaster', 'Button.Group', '--ms-color-ink'])(
		'should lead nowhere from %s',
		(code) => {
			expect(findComponentPath(code, NAMES, '/ui/')).toBeUndefined();
		}
	);
});
