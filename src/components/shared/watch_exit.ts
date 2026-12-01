import { readExitTimeMs } from '#components/shared/read_exit_time';

/** Added to the computed run time so the end event, which arrives after it, wins over the safety timer. */
export const EXIT_SAFETY_MARGIN_MS = 50;

const END_EVENTS = [
	'transitionend',
	'transitioncancel',
	'animationend',
	'animationcancel',
] as const;

function hasRunningAnimation(element: HTMLElement): boolean {
	if (typeof element.getAnimations !== 'function') return false;
	return element
		.getAnimations()
		.some(({ playState, pending }) => playState === 'running' || pending);
}

function watchElement(
	element: HTMLElement,
	runTimeMs: number,
	onDone: () => void
): () => void {
	let isDone = false;
	const stopListening = () => {
		clearTimeout(timerId);
		for (const type of END_EVENTS) {
			element.removeEventListener(type, handleEnd);
		}
	};
	const finish = () => {
		if (isDone) return;
		isDone = true;
		stopListening();
		onDone();
	};
	function handleEnd(event: Event): void {
		if (event.target !== element) return;
		if (hasRunningAnimation(element)) return;
		finish();
	}
	const timerId = setTimeout(finish, runTimeMs + EXIT_SAFETY_MARGIN_MS);
	for (const type of END_EVENTS) element.addEventListener(type, handleEnd);
	return () => {
		isDone = true;
		stopListening();
	};
}

/**
 * Calls `callback` once the current task has finished, so the element that
 * triggered an instant exit is still there while its own event handlers run
 * (a focused element removed in the middle of a key press breaks the handlers
 * that read it afterwards). Returns the function that cancels the call.
 */
function callOnMicrotask(callback: () => void): () => void {
	let isCancelled = false;
	queueMicrotask(() => {
		if (!isCancelled) callback();
	});
	return () => {
		isCancelled = true;
	};
}

/**
 * Calls `onExited` once every element has finished its own exit transition or
 * animation. An element ends on its end or cancel event (never one bubbling
 * from a child) once none of its transitions or animations is still running,
 * so properties with different durations are all waited for; a safety timer
 * built from the computed durations and delays ends it anyway. An element
 * with nothing to wait for (no duration, `display: none`, absent) counts as
 * done; when none has anything to wait for, `onExited` is called right after
 * the current task. Returns the function that cancels the watch.
 */
export function watchExit(
	elements: readonly (HTMLElement | null)[],
	onExited: () => void
): () => void {
	const waited = elements
		.filter((element): element is HTMLElement => element !== null)
		.map((element) => ({ element, runTimeMs: readExitTimeMs(element) }))
		.filter(({ runTimeMs }) => runTimeMs > 0);
	if (waited.length === 0) return callOnMicrotask(onExited);
	let remaining = waited.length;
	const handleDone = () => {
		remaining -= 1;
		if (remaining === 0) onExited();
	};
	const cancels = waited.map(({ element, runTimeMs }) =>
		watchElement(element, runTimeMs, handleDone)
	);
	return () => cancels.forEach((cancel) => cancel());
}
