const KEYFRAMES_NAMES = ['ms-spin', 'ms-toast-timer'] as const;

/**
 * Every `@keyframes` the library can emit starts with `ms-`: presetWind4's own
 * animations (`spin`, `ping`, `pulse`...) are replaced instead of extended, so
 * a global `@keyframes spin` can never leak into an app.
 */
export const LIBRARY_ANIMATION = {
	keyframes: {
		'ms-spin': '{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
		'ms-toast-timer': '{from{transform:scaleX(1)}to{transform:scaleX(0)}}',
	},
	durations: Object.fromEntries(KEYFRAMES_NAMES.map((name) => [name, '1s'])),
	timingFns: Object.fromEntries(
		KEYFRAMES_NAMES.map((name) => [name, 'linear'])
	),
	counts: { 'ms-spin': 'infinite' },
} as const;
