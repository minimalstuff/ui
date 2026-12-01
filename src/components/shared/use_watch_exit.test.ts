import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { useWatchExit } from '#components/shared/use_watch_exit';

type Params = { isExiting: boolean };

function createTransitionedElement(): HTMLElement {
	const element = document.createElement('div');
	element.style.transitionProperty = 'opacity';
	element.style.transitionDuration = '200ms';
	document.body.append(element);
	return element;
}

afterEach(() => {
	document.body.replaceChildren();
});

function renderWatch(element: HTMLElement | null, onExited: () => void) {
	return renderHook(
		({ isExiting }: Readonly<Params>) =>
			useWatchExit({ isExiting, getElements: () => [element], onExited }),
		{ initialProps: { isExiting: false } }
	);
}

describe('useWatchExit', () => {
	test('should not watch while the content is not exiting', () => {
		const onExited = vi.fn<() => void>();
		renderWatch(null, onExited);

		expect(onExited).not.toHaveBeenCalled();
	});

	test('should call back once the element has finished its exit', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();
		const { rerender } = renderWatch(element, onExited);

		rerender({ isExiting: true });
		expect(onExited).not.toHaveBeenCalled();
		element.dispatchEvent(new Event('transitionend'));

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should call back right after the task when there is no element to wait for', async () => {
		const onExited = vi.fn<() => void>();
		const { rerender } = renderWatch(null, onExited);

		await act(async () => rerender({ isExiting: true }));

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should cancel the wait when the content reopens', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();
		const { rerender } = renderWatch(element, onExited);

		rerender({ isExiting: true });
		rerender({ isExiting: false });
		element.dispatchEvent(new Event('transitionend'));

		expect(onExited).not.toHaveBeenCalled();
	});

	test('should cancel the wait when the content unmounts', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();
		const { rerender, unmount } = renderWatch(element, onExited);

		rerender({ isExiting: true });
		unmount();
		element.dispatchEvent(new Event('transitionend'));

		expect(onExited).not.toHaveBeenCalled();
	});
});
