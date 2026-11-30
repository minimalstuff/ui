import type { Rule } from 'unocss';

/**
 * `ms-font-base` sets the font family every component root and portaled
 * surface reads from `--ms-font-family`. The heading utilities read the
 * heading tokens: `ms-font-heading` sets the
 * family and the weight, `ms-text-heading` the size and the line height,
 * `ms-tracking-heading` the letter spacing.
 */
export const TYPOGRAPHY_RULES: readonly Rule[] = [
	['ms-font-base', { 'font-family': 'var(--ms-font-family)' }],
	[
		'ms-font-heading',
		{
			'font-family': 'var(--ms-heading-font-family)',
			'font-weight': 'var(--ms-heading-font-weight)',
		},
	],
	[
		'ms-text-heading',
		{
			'font-size': 'var(--ms-heading-font-size)',
			'line-height': 'var(--ms-heading-line-height)',
		},
	],
	[
		'ms-tracking-heading',
		{ 'letter-spacing': 'var(--ms-heading-letter-spacing)' },
	],
];
