import type { Rule } from 'unocss';

/**
 * `ms-duration-<step>` reads a duration token (presetWind4 only knows
 * numbers). It sets `--un-duration` the way presetWind4 does, so the
 * `ms-transition-*` utilities pick it up. `ms-scale-enter` is the closed
 * scale of an opening surface; `ms-enter-offset-x|y` shift it by the enter
 * offset, `-reverse` toward the other side.
 */
export const MOTION_RULES: readonly Rule[] = [
	[
		/^ms-duration-(instant|fast|normal|slow)$/,
		([, step]) => ({
			'--un-duration': `var(--ms-duration-${step})`,
			'transition-duration': `var(--ms-duration-${step})`,
		}),
	],
	['ms-scale-enter', { scale: 'var(--ms-enter-scale)' }],
	['ms-enter-offset-x', { translate: 'var(--ms-enter-offset) 0' }],
	[
		'ms-enter-offset-x-reverse',
		{ translate: 'calc(var(--ms-enter-offset) * -1) 0' },
	],
	['ms-enter-offset-y', { translate: '0 var(--ms-enter-offset)' }],
	[
		'ms-enter-offset-y-reverse',
		{ translate: '0 calc(var(--ms-enter-offset) * -1)' },
	],
];
