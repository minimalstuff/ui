import { symbols, type CSSObject, type Rule } from 'unocss';

const BORDER_WIDTH_PROPERTIES: Readonly<Record<string, string>> = {
	'': 'border-width',
	t: 'border-top-width',
	r: 'border-right-width',
	b: 'border-bottom-width',
	l: 'border-left-width',
};

const RING_SHADOW_COMPOSITION =
	'var(--un-inset-shadow), var(--un-inset-ring-shadow), var(--un-ring-offset-shadow), var(--un-ring-shadow), var(--un-shadow)';

function readBorderWidthProperty(side: string | undefined): string {
	return BORDER_WIDTH_PROPERTIES[side ?? ''] ?? 'border-width';
}

function buildRingRule(width: string): CSSObject {
	return {
		'--un-ring-shadow': `var(--un-ring-inset,) 0 0 0 calc(${width} + var(--un-ring-offset-width)) var(--un-ring-color, currentColor)`,
		'box-shadow': RING_SHADOW_COMPOSITION,
	};
}

/**
 * Border, outline and ring widths read the border and focus tokens instead of
 * the lengths of presetWind4. These rules come after the preset's, so the
 * names that exist in both (`ms-border`, `ms-border-b`, `ms-outline-hidden`)
 * take the token.
 */
export const BORDER_FOCUS_RULES: readonly Rule[] = [
	[
		/^ms-border(?:-([trbl]))?$/,
		([, side]) => ({
			[readBorderWidthProperty(side)]: 'var(--ms-border-width)',
		}),
	],
	[
		/^ms-border(?:-([trbl]))?-thick$/,
		([, side]) => ({
			[readBorderWidthProperty(side)]: 'var(--ms-border-width-thick)',
		}),
	],
	['ms-ring-focus-width', buildRingRule('var(--ms-focus-width)')],
	[
		'ms-ring-offset-focus-width',
		{
			'--un-ring-offset-width': 'var(--ms-focus-offset-width)',
			'--un-ring-offset-shadow':
				'var(--un-ring-inset,) 0 0 0 var(--un-ring-offset-width) var(--un-ring-offset-color)',
		},
	],
	[
		'ms-outline-focus-width',
		{
			'outline-style': 'solid',
			'outline-width': 'var(--ms-focus-width)',
		},
	],
	[
		'ms-outline-offset-focus-width',
		{ 'outline-offset': 'var(--ms-focus-offset-width)' },
	],
	[
		'ms-outline-offset-focus-width-inward',
		{ 'outline-offset': 'calc(var(--ms-focus-offset-width) * -1)' },
	],
	[
		'ms-outline-hidden',
		[
			{ 'outline-style': 'none' },
			{
				[symbols.parent]: '@media (forced-colors: active)',
				'outline-width': 'var(--ms-focus-width)',
				'outline-style': 'solid',
				'outline-color': 'transparent',
				'outline-offset': 'var(--ms-focus-offset-width)',
			},
		],
	],
];
