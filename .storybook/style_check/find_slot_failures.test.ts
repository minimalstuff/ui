import { afterEach, describe, expect, test } from 'vitest';

import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';
import { findSlotFailures } from '#storybook/style_check/find_slot_failures.ts';

function buildDeclaration(
	overrides: Partial<LibraryDeclaration>
): LibraryDeclaration {
	return {
		elementId: 0,
		target: 'self',
		property: 'background-color',
		longhands: ['background-color'],
		value: 'var(--ms-color-surface)',
		selector: '.ms-bg-surface',
		mediaText: '',
		isWinner: true,
		...overrides,
	};
}

function mount(slot: string | undefined): Map<number, Element> {
	const element = document.createElement('div');
	if (slot) element.setAttribute('data-ms-slot', slot);
	document.body.append(element);
	return new Map([[0, element]]);
}

afterEach(() => {
	document.body.replaceChildren();
});

describe('findSlotFailures', () => {
	test('should name a styled element that has no slot', () => {
		const failures = findSlotFailures(mount(undefined), [buildDeclaration({})]);

		expect(failures).toEqual([
			'no slot: <div class=""> receives .ms-bg-surface { background-color: var(--ms-color-surface) }',
		]);
	});

	test('should accept a styled element that has a slot', () => {
		const failures = findSlotFailures(mount('card'), [buildDeclaration({})]);

		expect(failures).toEqual([]);
	});

	test('should not ask a slot for an element that only gets constants', () => {
		const failures = findSlotFailures(mount(undefined), [
			buildDeclaration({
				property: 'min-width',
				longhands: ['min-width'],
				value: 'calc(var(--ms-spacing) * 0)',
				selector: '.ms-min-w-0',
			}),
		]);

		expect(failures).toEqual([]);
	});
});
