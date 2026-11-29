const CLOSE_DISTANCE_RATIO = 0.25;
const EXPAND_DISTANCE_RATIO = 0.25;
const CLOSE_VELOCITY_PX_PER_MS = 0.5;
const EXPAND_VELOCITY_PX_PER_MS = 0.5;
const VELOCITY_WINDOW_MS = 100;

export interface PointerSample {
	y: number;
	time: number;
}

interface ExpandMeasure {
	growth: number;
	currentHeight: number;
	fullHeight: number;
	/** Upward speed in px/ms (positive when moving up). */
	upwardVelocity: number;
}

interface ReleaseMeasure {
	distance: number;
	panelHeight: number;
	velocity: number;
}

/** Keeps only the samples of the last `VELOCITY_WINDOW_MS` before `sample`, then appends it. */
export function appendRecentSample(
	samples: readonly PointerSample[],
	sample: PointerSample
): PointerSample[] {
	return [
		...samples.filter(
			(previous) => previous.time >= sample.time - VELOCITY_WINDOW_MS
		),
		sample,
	];
}

/** Downward speed in px/ms over the last `VELOCITY_WINDOW_MS` of `samples`; `0` when it cannot be measured. */
export function getDownwardVelocity(samples: readonly PointerSample[]): number {
	const last = samples.at(-1);
	if (last === undefined) return 0;
	const recentSamples = samples.filter(
		(sample) => sample.time >= last.time - VELOCITY_WINDOW_MS
	);
	const elapsed = last.time - recentSamples[0].time;
	if (elapsed <= 0) return 0;
	return (last.y - recentSamples[0].y) / elapsed;
}

/** A release closes the sheet past a quarter of its height, or on a downward flick faster than 0.5 px/ms; anything else springs back. */
export function shouldCloseSheet({
	distance,
	panelHeight,
	velocity,
}: Readonly<ReleaseMeasure>): boolean {
	return (
		distance > panelHeight * CLOSE_DISTANCE_RATIO ||
		velocity > CLOSE_VELOCITY_PX_PER_MS
	);
}

/** An upward release expands the sheet when it grew past a quarter of the room left up to the full height, or on an upward flick faster than 0.5 px/ms; anything else springs back. A sheet already at full height has nothing to expand. */
export function shouldExpandSheet({
	growth,
	currentHeight,
	fullHeight,
	upwardVelocity,
}: Readonly<ExpandMeasure>): boolean {
	const room = fullHeight - currentHeight;
	if (room <= 0) return false;
	return (
		growth > room * EXPAND_DISTANCE_RATIO ||
		upwardVelocity > EXPAND_VELOCITY_PX_PER_MS
	);
}
