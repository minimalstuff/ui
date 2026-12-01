import type { ProbeKind } from '#theme/probe_kind.ts';

export type ProbeMode = 'light' | 'dark';

export type ProbeValueRequest = {
	readonly kind: ProbeKind;
	/** Position of the token among the tokens of its kind: it makes every value different from the others of its kind. */
	readonly index: number;
	/** What the manifest declares today, used to keep the probe in the same magnitude. */
	readonly defaultValue: string;
	readonly mode: ProbeMode;
};

const GOLDEN_ANGLE_DEGREES = 137.508;
const FULL_TURN_DEGREES = 360;
const MAXIMUM_DECIMALS = 5;
const SCALE_BASE = 1.07;
const SCALE_STEP = 0.0009;
const NUMBER_WITH_UNIT = /^(-?[\d.]+)([a-z%]*)$/;
const PROBE_SVG_WIDTH_BASE = 8;
const PROBE_SVG_WIDTH_STEP = 0.07;

function formatNumber(value: number): string {
	return String(Number(value.toFixed(MAXIMUM_DECIMALS)));
}

function buildHue(index: number): number {
	const hue = (index * GOLDEN_ANGLE_DEGREES) % FULL_TURN_DEGREES;
	return Number(hue.toFixed(2));
}

function buildColor(index: number, mode: ProbeMode): string {
	const lightness = mode === 'light' ? 0.72 : 0.46;
	return `oklch(${lightness} 0.19 ${buildHue(index)})`;
}

function buildShadow(index: number, mode: ProbeMode): string {
	const offset = 1 + index + (mode === 'dark' ? 1 : 0);
	const blur = 3 + index;
	const spread = index % 4;
	return `0 ${offset}px ${blur}px ${spread}px ${buildColor(index, mode)}`;
}

function scaleLiteral(defaultValue: string, index: number): string {
	const [, amount = '1', unit = ''] = NUMBER_WITH_UNIT.exec(defaultValue) ?? [];
	const factor = SCALE_BASE + index * SCALE_STEP;
	return `${formatNumber(Number(amount) * factor)}${unit}`;
}

function buildImage(index: number): string {
	const width = formatNumber(
		PROBE_SVG_WIDTH_BASE + index * PROBE_SVG_WIDTH_STEP
	);
	return `url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='${width}' height='24'/%3E%3C/svg%3E")`;
}

type ValueBuilder = (request: Readonly<ProbeValueRequest>) => string;

const BUILDERS: Readonly<Record<ProbeKind, ValueBuilder>> = {
	color: ({ index, mode }) => buildColor(index, mode),
	scheme: () => 'light dark',
	shadow: ({ index, mode }) => buildShadow(index, mode),
	'border-width': ({ index }) => `${3 + index}px`,
	length: ({ index }) => `${formatNumber(0.31 + index * 0.0073)}rem`,
	'scaled-length': ({ defaultValue, index }) =>
		scaleLiteral(defaultValue, index),
	'scaled-number': ({ defaultValue, index }) =>
		scaleLiteral(defaultValue, index),
	time: ({ defaultValue, index }) =>
		/^[\d.]+ms$/.test(defaultValue)
			? scaleLiteral(defaultValue, index)
			: `${formatNumber(90 + index * 0.37)}ms`,
	easing: ({ index }) =>
		`cubic-bezier(${formatNumber(0.05 + index * 0.0011)}, 0.1, 0.25, 0.9)`,
	'font-family': ({ index }) => `"Probe Family ${index}", serif`,
	'font-feature-settings': ({ index }) =>
		`"ss${String((index % 20) + 1).padStart(2, '0')}" 1`,
	'font-variation-settings': ({ index }) => `"wght" ${400 + (index % 400)}`,
	'font-weight': ({ index }) => String(430 + index),
	'text-transform': () => 'lowercase',
	filter: ({ index }) => `blur(${formatNumber(9 + index * 0.07)}px)`,
	fraction: ({ index }) => formatNumber(0.2 + ((index * 0.0037) % 0.6)),
	percentage: ({ index }) => `${formatNumber(25 + index * 0.13)}%`,
	'percentage-width': ({ index }) => `${formatNumber(88 + index * 0.03)}%`,
	width: ({ index }) => `${formatNumber(26 + index * 0.17)}rem`,
	'viewport-height': ({ index }) => `${formatNumber(70 + index * 0.11)}svh`,
	'small-length': ({ index }) =>
		`${formatNumber(1 + (index % 9) * 0.37 + index * 0.001)}px`,
	scale: ({ index }) => formatNumber(0.7 + index * 0.0021),
	'letter-spacing': ({ index }) => `${formatNumber(-0.05 + index * 0.0003)}em`,
	image: ({ index }) => buildImage(index),
};

/**
 * A value of the requested kind that is valid for its CSS property, in the
 * magnitude of the default, and different from the default and from the value
 * any other token of the manifest gets (colours by their hue, the others by
 * their position).
 */
export function buildProbeValue(request: Readonly<ProbeValueRequest>): string {
	return BUILDERS[request.kind](request);
}
