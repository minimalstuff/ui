import { EXIT_SAFETY_MARGIN_MS } from '#components/shared/watch_exit';

/** The exit duration the tests give to every element: happy-dom has no stylesheet, so without it an exit would end at once. */
export const TEST_EXIT_DURATION_MS = 200;

/** Fake-timer time that is enough for any exit to end by its safety timer. */
export const TEST_EXIT_SETTLE_MS =
	TEST_EXIT_DURATION_MS + EXIT_SAFETY_MARGIN_MS;

/** Gives every element an opacity transition of `durationMs`; returns the function that takes it away. */
export function installExitTransition(
	durationMs: number = TEST_EXIT_DURATION_MS
): () => void {
	const style = document.createElement('style');
	style.textContent = `* { transition-property: opacity; transition-duration: ${durationMs}ms; }`;
	document.head.append(style);
	return () => style.remove();
}
