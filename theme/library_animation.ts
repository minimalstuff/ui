const KEYFRAMES_NAMES = ['ms-spin', 'ms-pulse', 'ms-toast-timer'] as const;

/**
 * Every `@keyframes` the library can emit starts with `ms-`: presetWind4's own
 * animations (`spin`, `ping`, `pulse`...) are replaced instead of extended, so
 * a global `@keyframes spin` can never leak into an app.
 */
export const LIBRARY_ANIMATION = {
	keyframes: {
		'ms-spin': '{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
		'ms-pulse': '{0%,100%{opacity:1}50%{opacity:0.45}}',
		'ms-toast-timer': '{from{transform:scaleX(1)}to{transform:scaleX(0)}}',
	},
	durations: {
		...Object.fromEntries(KEYFRAMES_NAMES.map((name) => [name, '1s'])),
		'ms-pulse': '2s',
	},
	timingFns: {
		...Object.fromEntries(KEYFRAMES_NAMES.map((name) => [name, 'linear'])),
		'ms-pulse': 'ease-in-out',
	},
	counts: { 'ms-spin': 'infinite', 'ms-pulse': 'infinite' },
} as const;
