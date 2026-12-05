import { afterEach, describe, expect, test } from 'vitest';

import { canReclaimFocus } from '#components/shared/can_reclaim_focus';

function addContainer(): HTMLDivElement {
	return document.body.appendChild(document.createElement('div'));
}

function addFocusedButton(parent: HTMLElement): void {
	parent.appendChild(document.createElement('button')).focus();
}

describe('canReclaimFocus', () => {
	afterEach(() => {
		document.body.replaceChildren();
	});

	test('should allow it when focus is on the body', () => {
		expect(canReclaimFocus(addContainer())).toBe(true);
	});

	test('should allow it when focus is inside the surface', () => {
		const surface = addContainer();
		addFocusedButton(surface);

		expect(canReclaimFocus(surface)).toBe(true);
	});

	test('should allow it when focus is inside another inert subtree', () => {
		const closingSurface = addContainer();
		addFocusedButton(closingSurface);
		closingSurface.setAttribute('inert', '');

		expect(canReclaimFocus(addContainer())).toBe(true);
	});

	test('should refuse when focus is on another element of the page', () => {
		const surface = addContainer();
		addFocusedButton(addContainer());

		expect(canReclaimFocus(surface)).toBe(false);
	});
});
