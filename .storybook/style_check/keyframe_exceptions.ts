type KeyframeException = {
	readonly keyframes: string;
	readonly property: string;
	readonly value: string;
	readonly reason: string;
};

/**
 * Keyframe declarations that are not an admitted constant of spec 9.1 and
 * read no token. One entry per keyframes, property and value, one reason each.
 */
const KEYFRAME_EXCEPTIONS: readonly KeyframeException[] = [
	{
		keyframes: 'ms-toast-timer',
		property: 'transform',
		value: 'scaleX(1)',
		reason:
			'the timer bar starts full: an endpoint of the countdown, not a style',
	},
	{
		keyframes: 'ms-toast-timer',
		property: 'transform',
		value: 'scaleX(0)',
		reason:
			'the timer bar ends empty: an endpoint of the countdown, not a style',
	},
	{
		keyframes: 'ms-tabs-panel-in',
		property: 'transform',
		value: 'translateY(0px)',
		reason:
			'the panel ends at its resting position: the enter offset is the token',
	},
	{
		keyframes: 'ms-pulse',
		property: 'opacity',
		value: '0.45',
		reason:
			'depth of the reduced motion pulse of the spinner ring: the signal that it is still working, not a theme style',
	},
	{
		keyframes: 'ms-spin',
		property: 'transform',
		value: 'rotate(0deg)',
		reason:
			'one full turn of the spinner ring: an endpoint of the loop, not a style',
	},
	{
		keyframes: 'ms-spin',
		property: 'transform',
		value: 'rotate(360deg)',
		reason:
			'one full turn of the spinner ring: an endpoint of the loop, not a style',
	},
];

export function isKeyframeException(
	keyframes: string,
	property: string,
	value: string
): boolean {
	return KEYFRAME_EXCEPTIONS.some(
		(exception) =>
			exception.keyframes === keyframes &&
			exception.property === property &&
			exception.value === value
	);
}
