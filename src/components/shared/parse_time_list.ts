const MILLISECONDS_PER_SECOND = 1000;
const TIME_PATTERN = /^(-?\d*\.?\d+)(ms|s)$/;

/** Milliseconds of one CSS time (`150ms`, `.2s`), or 0 when the text is not a time. */
export function parseTimeMs(time: string): number {
	const match = TIME_PATTERN.exec(time.trim());
	if (!match) return 0;
	const amount = Number.parseFloat(match[1]);
	return match[2] === 's' ? amount * MILLISECONDS_PER_SECOND : amount;
}

/** Milliseconds of every entry of a comma-separated CSS time list; an empty text gives an empty array. */
export function parseTimeList(times: string): number[] {
	if (times.trim() === '') return [];
	return times.split(',').map(parseTimeMs);
}
