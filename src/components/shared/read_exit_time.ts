import { parseTimeList } from '#components/shared/parse_time_list';

const NO_ENTRY = 'none';

function pickCycled(values: readonly number[], index: number): number {
	if (values.length === 0) return 0;
	return values[index % values.length];
}

function longestRun(names: string, durations: string, delays: string): number {
	const entries = names.split(',').map((name) => name.trim());
	const durationList = parseTimeList(durations);
	const delayList = parseTimeList(delays);
	return entries.reduce((longest, name, index) => {
		if (name === NO_ENTRY || name === '') return longest;
		const run = pickCycled(durationList, index) + pickCycled(delayList, index);
		return Math.max(longest, run);
	}, 0);
}

/**
 * Milliseconds the element's own transitions and animations can run: the
 * longest duration plus delay of the transition list and of the animation
 * list, each list cycled over its property or name list as CSS does. 0 when
 * the element is not rendered, or when nothing is transitioned.
 */
export function readExitTimeMs(element: Element): number {
	const style = getComputedStyle(element);
	if (style.display === 'none') return 0;
	return Math.max(
		longestRun(
			style.transitionProperty,
			style.transitionDuration,
			style.transitionDelay
		),
		longestRun(
			style.animationName,
			style.animationDuration,
			style.animationDelay
		)
	);
}
