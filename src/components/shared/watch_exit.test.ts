import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
	EXIT_SAFETY_MARGIN_MS,
	watchExit,
} from '#components/shared/watch_exit';

type AnimationTiming = { readonly endTime: number; readonly localTime: number };

type FakeAnimation = Pick<Animation, 'playState' | 'pending'> & {
	readonly effect?: { readonly getComputedTiming: () => AnimationTiming };
};

function createLateAnimation(timing: Readonly<AnimationTiming>): FakeAnimation {
	return {
		playState: 'running',
		pending: false,
		effect: { getComputedTiming: () => timing },
	};
}

function createTransitionedElement(durations = '200ms'): HTMLElement {
	const element = document.createElement('div');
	element.style.transitionProperty = 'opacity';
	element.style.transitionDuration = durations;
	document.body.append(element);
	return element;
}

function stubRunningAnimations(
	element: HTMLElement,
	animations: () => FakeAnimation[]
): void {
	Object.defineProperty(element, 'getAnimations', {
		value: animations,
		configurable: true,
	});
}

function endTransition(target: Element): void {
	target.dispatchEvent(new Event('transitionend', { bubbles: true }));
}

beforeEach(() => {
	vi.useFakeTimers();
});

afterEach(() => {
	vi.useRealTimers();
	document.body.replaceChildren();
});

describe('watchExit', () => {
	test('should call back right after the task when there is nothing to wait for', async () => {
		const onExited = vi.fn<() => void>();
		const element = document.createElement('div');
		document.body.append(element);

		watchExit([element, null], onExited);
		expect(onExited).not.toHaveBeenCalled();
		await Promise.resolve();

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should call back right after the task for an element that is display none', async () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();
		element.style.display = 'none';

		watchExit([element], onExited);
		await Promise.resolve();

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should not call back right after the task when the watch is cancelled at once', async () => {
		const onExited = vi.fn<() => void>();

		watchExit([], onExited)();
		await Promise.resolve();

		expect(onExited).not.toHaveBeenCalled();
	});

	test('should wait for the end of the transition of the element itself', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();

		watchExit([element], onExited);
		expect(onExited).not.toHaveBeenCalled();
		endTransition(element);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should ignore a transition end that bubbles from a child', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();
		const child = document.createElement('span');
		element.append(child);

		watchExit([element], onExited);
		endTransition(child);

		expect(onExited).not.toHaveBeenCalled();
	});

	test('should keep waiting while another transition of the element still runs', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement('150ms, 400ms');
		stubRunningAnimations(element, () => [
			{ playState: 'running', pending: false },
		]);

		watchExit([element], onExited);
		endTransition(element);
		expect(onExited).not.toHaveBeenCalled();

		stubRunningAnimations(element, () => [
			{ playState: 'finished', pending: false },
		]);
		endTransition(element);
		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should finish on a cancelled transition', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();

		watchExit([element], onExited);
		element.dispatchEvent(new Event('transitioncancel'));

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should finish on the safety timer when no end event arrives', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement('300ms');

		watchExit([element], onExited);
		vi.advanceTimersByTime(300 + EXIT_SAFETY_MARGIN_MS - 1);
		expect(onExited).not.toHaveBeenCalled();
		vi.advanceTimersByTime(1);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should give a transition that started late its remaining time before the safety timer ends the watch', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement('300ms');
		stubRunningAnimations(element, () => [
			createLateAnimation({ endTime: 300, localTime: 100 }),
		]);

		watchExit([element], onExited);
		vi.advanceTimersByTime(300 + EXIT_SAFETY_MARGIN_MS);
		expect(onExited).not.toHaveBeenCalled();
		vi.advanceTimersByTime(200 + EXIT_SAFETY_MARGIN_MS);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should end the watch on the second safety timer when a transition never progresses', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement('300ms');
		stubRunningAnimations(element, () => [
			createLateAnimation({ endTime: 300, localTime: 0 }),
		]);

		watchExit([element], onExited);
		vi.advanceTimersByTime(2 * (300 + EXIT_SAFETY_MARGIN_MS));

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should not wait past the safety timer for an endless animation', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement('300ms');
		stubRunningAnimations(element, () => [
			createLateAnimation({ endTime: Infinity, localTime: 0 }),
		]);

		watchExit([element], onExited);
		vi.advanceTimersByTime(300 + EXIT_SAFETY_MARGIN_MS);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should wait for every element before calling back', () => {
		const onExited = vi.fn<() => void>();
		const backdrop = createTransitionedElement();
		const panel = createTransitionedElement();

		watchExit([backdrop, panel], onExited);
		endTransition(backdrop);
		expect(onExited).not.toHaveBeenCalled();
		endTransition(panel);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should call back once even when the end event and the timer both fire', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();

		watchExit([element], onExited);
		endTransition(element);
		vi.advanceTimersByTime(1000);

		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should not call back after the watch is cancelled', () => {
		const onExited = vi.fn<() => void>();
		const element = createTransitionedElement();

		const cancel = watchExit([element], onExited);
		cancel();
		endTransition(element);
		vi.advanceTimersByTime(1000);

		expect(onExited).not.toHaveBeenCalled();
	});

	test('should keep two watches on two elements independent', () => {
		const firstExited = vi.fn<() => void>();
		const secondExited = vi.fn<() => void>();
		const first = createTransitionedElement();
		const second = createTransitionedElement();

		watchExit([first], firstExited);
		watchExit([second], secondExited);
		endTransition(first);

		expect(firstExited).toHaveBeenCalledTimes(1);
		expect(secondExited).not.toHaveBeenCalled();
	});
});
