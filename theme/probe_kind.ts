import type { Token } from '#theme/token_types.ts';

/**
 * What a probe value has to be valid for. Each kind is checked against a real
 * CSS property in the browser (`PROBE_KIND_PROPERTY`), so a probe value that a
 * component would drop as invalid cannot make a hard-coded value look themed.
 */
export type ProbeKind =
	| 'color'
	| 'scheme'
	| 'shadow'
	| 'border-width'
	| 'length'
	| 'scaled-length'
	| 'scaled-number'
	| 'time'
	| 'easing'
	| 'font-family'
	| 'font-feature-settings'
	| 'font-variation-settings'
	| 'font-weight'
	| 'text-transform'
	| 'filter'
	| 'fraction'
	| 'percentage'
	| 'percentage-width'
	| 'width'
	| 'viewport-height'
	| 'small-length'
	| 'scale'
	| 'letter-spacing'
	| 'image';

export const PROBE_KIND_PROPERTY: Readonly<Record<ProbeKind, string>> = {
	color: 'color',
	scheme: 'color-scheme',
	shadow: 'box-shadow',
	'border-width': 'border-top-width',
	length: 'padding-top',
	'scaled-length': 'padding-top',
	'scaled-number': 'line-height',
	time: 'transition-duration',
	easing: 'transition-timing-function',
	'font-family': 'font-family',
	'font-feature-settings': 'font-feature-settings',
	'font-variation-settings': 'font-variation-settings',
	'font-weight': 'font-weight',
	'text-transform': 'text-transform',
	filter: 'backdrop-filter',
	fraction: 'opacity',
	percentage: 'opacity',
	'percentage-width': 'width',
	width: 'width',
	'viewport-height': 'height',
	'small-length': 'min-height',
	scale: 'scale',
	'letter-spacing': 'letter-spacing',
	image: 'mask-image',
};

const LITERAL_LENGTH = /^-?[\d.]+(?:rem|px|em)$/;
const LITERAL_NUMBER = /^-?[\d.]+$/;
const LITERAL_TIME = /^[\d.]+m?s$/;
const ZERO_LITERAL = /^-?0+(?:\.0+)?(?![\d.])/;

const KIND_BY_NAME: readonly (readonly [pattern: RegExp, kind: ProbeKind])[] = [
	[/^--ms-icon-/, 'image'],
	[/-(?:bg|color)$/, 'color'],
	[/border-width|focus-(?:offset-)?width/, 'border-width'],
	[/font-family$/, 'font-family'],
	[/font-feature-settings$/, 'font-feature-settings'],
	[/font-variation-settings$/, 'font-variation-settings'],
	[/font-weight/, 'font-weight'],
	[/text-transform$/, 'text-transform'],
	[/backdrop-filter$/, 'filter'],
	[/(?:disabled|toast-timer)-opacity$/, 'fraction'],
	[/divider-opacity$/, 'percentage'],
	[/-scale$/, 'scale'],
	[/duration/, 'time'],
	[/ease|timing-function/, 'easing'],
	[/modal-width$/, 'percentage-width'],
	[/modal-max-width|container-/, 'width'],
	[/sheet-height$|modal-max-height$/, 'viewport-height'],
	[/control-min-height$/, 'small-length'],
	[/letter-spacing/, 'letter-spacing'],
];

function readDefaultValue(token: Token): string {
	if (token.type === 'value') return token.value.trim();
	if (token.type === 'listed') return token.fallback?.trim() ?? '';
	return '';
}

function classifyByDefault(defaultValue: string): ProbeKind {
	if (ZERO_LITERAL.test(defaultValue)) return 'length';
	if (LITERAL_LENGTH.test(defaultValue)) return 'scaled-length';
	if (LITERAL_NUMBER.test(defaultValue)) return 'scaled-number';
	if (LITERAL_TIME.test(defaultValue)) return 'time';
	return 'length';
}

/**
 * The kind of value a token takes, or `undefined` for a token the probe does
 * not set: a runtime variable, which the library's own JavaScript writes.
 */
export function classifyProbeKind(
	token: Readonly<Token>
): ProbeKind | undefined {
	switch (token.type) {
		case 'color':
			return 'color';
		case 'scheme':
			return 'scheme';
		case 'mode-value':
			return 'shadow';
		case 'listed':
			if (token.kind === 'runtime') return undefined;
			break;
		case 'value':
			break;
	}
	const namedKind = KIND_BY_NAME.find(([pattern]) =>
		pattern.test(token.name)
	)?.[1];
	return namedKind ?? classifyByDefault(readDefaultValue(token));
}
