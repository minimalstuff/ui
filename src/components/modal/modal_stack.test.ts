import { describe, expect, test, vi } from 'vitest';

import {
	clearModalStack,
	hasOpenModal,
	isTopmostModal,
	registerModal,
} from '#components/modal/modal_stack';

describe('modal stack', () => {
	test('a single registered modal is topmost', () => {
		const token = Symbol('modal');
		const unregister = registerModal(token, vi.fn());

		expect(isTopmostModal(token)).toBe(true);

		unregister();
	});

	test('the most recently registered modal is topmost', () => {
		const firstToken = Symbol('modal');
		const secondToken = Symbol('modal');
		const unregisterFirst = registerModal(firstToken, vi.fn());
		const unregisterSecond = registerModal(secondToken, vi.fn());

		expect(isTopmostModal(firstToken)).toBe(false);
		expect(isTopmostModal(secondToken)).toBe(true);

		unregisterSecond();
		unregisterFirst();
	});

	test('unregistering the topmost modal restores the one beneath it', () => {
		const firstToken = Symbol('modal');
		const secondToken = Symbol('modal');
		const unregisterFirst = registerModal(firstToken, vi.fn());
		const unregisterSecond = registerModal(secondToken, vi.fn());

		unregisterSecond();

		expect(isTopmostModal(firstToken)).toBe(true);

		unregisterFirst();
	});

	test('a token that was never registered is never topmost', () => {
		const token = Symbol('modal');

		expect(isTopmostModal(token)).toBe(false);
	});

	test('unregistering twice is a no-op the second time', () => {
		const firstToken = Symbol('modal');
		const secondToken = Symbol('modal');
		const unregisterFirst = registerModal(firstToken, vi.fn());
		const unregisterSecond = registerModal(secondToken, vi.fn());

		unregisterFirst();
		unregisterFirst();

		expect(isTopmostModal(secondToken)).toBe(true);

		unregisterSecond();
	});

	test('clearing the stack leaves no modal open', () => {
		const token = Symbol('modal');
		registerModal(token, vi.fn<() => void>());

		clearModalStack();

		expect(isTopmostModal(token)).toBe(false);
	});

	test('should report an open modal only between registering and unregistering', () => {
		expect(hasOpenModal()).toBe(false);

		const unregister = registerModal(Symbol('modal'), vi.fn());
		expect(hasOpenModal()).toBe(true);

		unregister();
		expect(hasOpenModal()).toBe(false);
	});
});
