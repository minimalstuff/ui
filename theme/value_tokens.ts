import type { TokenFamily, TokenKind, ValueToken } from '#theme/token_types.ts';

type ValueTokenDefinition = {
	readonly family: TokenFamily;
	readonly kind: TokenKind;
	readonly name: string;
	readonly genericName: string;
	readonly value: string;
	readonly description: string;
};

const RESET_FONT_FAMILY =
	'ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"';
const RESET_MONO_FONT_FAMILY =
	'ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace';
const RESET_NORMAL_SETTING = 'normal';
const STANDARD_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

const SPACING_TOKENS: readonly ValueTokenDefinition[] = [
	{
		family: 'spacing',
		kind: 'contract',
		name: '--ms-spacing',
		genericName: '--spacing',
		value: '0.25rem',
		description: 'Unit of every spacing utility (padding, margin, gap, sizes).',
	},
];

const RADIUS_STEPS: readonly (readonly [string, string, TokenKind])[] = [
	['sm', '0.25rem', 'contract'],
	['md', '0.375rem', 'contract'],
	['lg', '0.5rem', 'contract'],
	['xl', '0.75rem', 'contract'],
	['none', '0', 'internal'],
	['DEFAULT', '0.25rem', 'internal'],
];

const RADIUS_TOKENS: readonly ValueTokenDefinition[] = RADIUS_STEPS.map(
	([key, value, kind]): ValueTokenDefinition => ({
		family: 'radius',
		kind,
		name: `--ms-radius-${key.toLowerCase()}`,
		genericName: `--radius-${key}`,
		value,
		description: `Radius scale step ${key}.`,
	})
);

const TYPOGRAPHY_STEPS: readonly (readonly [string, string, string])[] = [
	['xs', '0.75rem', '1rem'],
	['sm', '0.875rem', '1.25rem'],
	['base', '1rem', '1.5rem'],
	['lg', '1.125rem', '1.75rem'],
	['xl', '1.25rem', '1.75rem'],
];

const FONT_SIZE_TOKENS: readonly ValueTokenDefinition[] =
	TYPOGRAPHY_STEPS.flatMap(([step, fontSize, lineHeight]) => [
		{
			family: 'font-size',
			kind: 'contract',
			name: `--ms-font-size-${step}`,
			genericName: `--text-${step}-fontSize`,
			value: fontSize,
			description: `Font size of the ${step} step.`,
		},
		{
			family: 'line-height',
			kind: 'contract',
			name: `--ms-line-height-${step}`,
			genericName: `--text-${step}-lineHeight`,
			value: lineHeight,
			description: `Line height paired with the ${step} font size.`,
		},
	]);

const TEXT_TOKENS: readonly ValueTokenDefinition[] = [
	...FONT_SIZE_TOKENS,
	{
		family: 'font-weight',
		kind: 'contract',
		name: '--ms-font-weight-medium',
		genericName: '--fontWeight-medium',
		value: '500',
		description: 'Medium font weight.',
	},
	{
		family: 'font-weight',
		kind: 'contract',
		name: '--ms-font-weight-semibold',
		genericName: '--fontWeight-semibold',
		value: '600',
		description: 'Semibold font weight.',
	},
	{
		family: 'line-height',
		kind: 'contract',
		name: '--ms-line-height-relaxed',
		genericName: '--leading-relaxed',
		value: '1.625',
		description: 'Relaxed line height for running text.',
	},
	{
		family: 'letter-spacing',
		kind: 'contract',
		name: '--ms-letter-spacing-tight',
		genericName: '--tracking-tight',
		value: '-0.025em',
		description: 'Tight letter spacing.',
	},
];

const MOTION_TOKENS: readonly ValueTokenDefinition[] = [
	{
		family: 'ease',
		kind: 'contract',
		name: '--ms-ease-out',
		genericName: '--ease-out',
		value: 'cubic-bezier(0, 0, 0.2, 1)',
		description: 'Deceleration curve.',
	},
	{
		family: 'ease',
		kind: 'contract',
		name: '--ms-ease-in-out',
		genericName: '--ease-in-out',
		value: STANDARD_EASING,
		description: 'Symmetric acceleration and deceleration curve.',
	},
	{
		family: 'transition',
		kind: 'internal',
		name: '--ms-default-transition-duration',
		genericName: '--default-transition-duration',
		value: 'var(--ms-duration-fast)',
		description: 'Duration of a bare transition utility.',
	},
	{
		family: 'transition',
		kind: 'internal',
		name: '--ms-default-transition-timing-function',
		genericName: '--default-transition-timingFunction',
		value: 'var(--ms-ease-in-out)',
		description: 'Easing of a bare transition utility.',
	},
];

const CONTAINER_STEPS: readonly (readonly [string, string])[] = [
	['xs', '20rem'],
	['sm', '24rem'],
	['md', '28rem'],
	['lg', '32rem'],
	['2xl', '42rem'],
	['4xl', '56rem'],
];

const CONTAINER_TOKENS: readonly ValueTokenDefinition[] = CONTAINER_STEPS.map(
	([key, value]): ValueTokenDefinition => ({
		family: 'container',
		kind: 'internal',
		name: `--ms-container-${key}`,
		genericName: `--container-${key}`,
		value,
		description: `Width of the ${key} container (max-w utilities).`,
	})
);

const RESET_SETTINGS: readonly (readonly [string, string, string])[] = [
	['font-family', '--default-font-family', RESET_FONT_FAMILY],
	['mono-font-family', '--default-monoFont-family', RESET_MONO_FONT_FAMILY],
	[
		'font-feature-settings',
		'--default-font-featureSettings',
		RESET_NORMAL_SETTING,
	],
	[
		'font-variation-settings',
		'--default-font-variationSettings',
		RESET_NORMAL_SETTING,
	],
	[
		'mono-font-feature-settings',
		'--default-monoFont-featureSettings',
		RESET_NORMAL_SETTING,
	],
	[
		'mono-font-variation-settings',
		'--default-monoFont-variationSettings',
		RESET_NORMAL_SETTING,
	],
];

const RESET_TOKENS: readonly ValueTokenDefinition[] = RESET_SETTINGS.map(
	([key, genericName, value]): ValueTokenDefinition => ({
		family: 'reset',
		kind: 'internal',
		name: `--ms-reset-${key}`,
		genericName,
		value,
		description: `Reset ${key.replaceAll('-', ' ')} of html or code elements.`,
	})
);

export const VALUE_TOKENS: readonly ValueToken[] = [
	...SPACING_TOKENS,
	...RADIUS_TOKENS,
	...TEXT_TOKENS,
	...MOTION_TOKENS,
	...CONTAINER_TOKENS,
	...RESET_TOKENS,
].map((definition): ValueToken => ({ type: 'value', ...definition }));
