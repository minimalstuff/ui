import { useEffect } from 'react';

import { publishHeldExitSelector } from '#storybook/style_check/held_exit_selectors.ts';

const HOLD_EXIT_KEYFRAMES_NAME = 'ms-hold-exit';
const HOLD_EXIT_DURATION_SECONDS = 600;

const EXIT_END_EVENTS = [
	'transitionend',
	'transitioncancel',
	'animationend',
	'animationcancel',
] as const;

type HoldExitStyleProps = {
	selector: string;
};

/** Hides the end and cancel events of the held elements from their own listeners: the test runner pauses and restores animations once a story has played, which would end the exit. */
function muteExitEndEvents(selector: string): () => void {
	function stopHeldEvent(event: Event): void {
		if (!(event.target instanceof Element)) return;
		if (event.target.matches(selector)) event.stopPropagation();
	}
	for (const type of EXIT_END_EVENTS) {
		window.addEventListener(type, stopHeldEvent, true);
	}
	return () => {
		for (const type of EXIT_END_EVENTS) {
			window.removeEventListener(type, stopHeldEvent, true);
		}
	};
}

/** Keeps the elements matching `selector` on screen while they exit: no transition, an endless no-op animation the style check only pauses, and no event saying the exit ended. */
export function HoldExitStyle({ selector }: Readonly<HoldExitStyleProps>) {
	useEffect(() => {
		publishHeldExitSelector(selector);
		return muteExitEndEvents(selector);
	}, [selector]);

	const keyframes = `@keyframes ${HOLD_EXIT_KEYFRAMES_NAME}{from{outline-width:0}to{outline-width:0}}`;
	const rule = `${selector}{transition:none !important;animation:${HOLD_EXIT_KEYFRAMES_NAME} ${HOLD_EXIT_DURATION_SECONDS}s linear infinite !important}`;

	return <style>{`${keyframes}${rule}`}</style>;
}
