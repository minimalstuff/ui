const TICK_MS = 50;
const STABLE_TICKS = 8;
const MAXIMUM_WAIT_MS = 6000;

function takeFingerprint(): string {
	return Array.from(
		document.body.querySelectorAll('*'),
		(element) =>
			`${element.getAttribute('class')}|${element.getAttribute('data-state')}|${element.getAttribute('style')}`
	).join('\n');
}

function waitForTick(): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, TICK_MS);
	});
}

async function waitForSameFingerprint(
	previous: string,
	stableTicks: number,
	deadline: number
): Promise<void> {
	if (stableTicks >= STABLE_TICKS || performance.now() > deadline) return;
	await waitForTick();
	const current = takeFingerprint();
	await waitForSameFingerprint(
		current,
		current === previous ? stableTicks + 1 : 0,
		deadline
	);
}

/**
 * Resolves once the classes, states and inline styles of every element have
 * stopped changing for a number of ticks (an enter that starts from an
 * animation frame, a media query a component reads after a resize), or after
 * a maximum wait. The mutation-quiet wait alone lets a slow machine read a
 * dialog halfway through its enter.
 */
export function waitForStableDocument(): Promise<void> {
	return waitForSameFingerprint(
		takeFingerprint(),
		0,
		performance.now() + MAXIMUM_WAIT_MS
	);
}
