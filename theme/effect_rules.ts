import type { Rule } from 'unocss';

function buildBackdropFilter(token: string): Record<string, string> {
	return {
		'-webkit-backdrop-filter': `var(${token})`,
		'backdrop-filter': `var(${token})`,
	};
}

/**
 * `ms-backdrop-overlay` blurs the veil behind a dialog, `ms-backdrop-floating`
 * the surface of a menu or a popover, `ms-opacity-disabled` dims whatever is
 * disabled. Each reads a whole token, so a theme turns the effect off with
 * `none` or `1`.
 */
export const EFFECT_RULES: readonly Rule[] = [
	['ms-backdrop-overlay', buildBackdropFilter('--ms-backdrop-filter')],
	[
		'ms-backdrop-floating',
		buildBackdropFilter('--ms-floating-backdrop-filter'),
	],
	['ms-opacity-disabled', { opacity: 'var(--ms-disabled-opacity)' }],
];
