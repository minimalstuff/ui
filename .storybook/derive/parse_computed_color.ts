import { UnsupportedComputedColorError } from '#storybook/derive/unsupported_computed_color_error.ts';
import { fromOklch } from '#theme/derive/from_oklch.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { srgbToOklab } from '#theme/derive/srgb_to_oklab.ts';

const COLOR_FUNCTION = /^(rgba?|color|oklab|oklch)\(\s*(.*?)\s*\)$/;
const SEPARATOR = /\s*[\s,/]\s*/;
const PERCENT = 100;
const CHANNEL_MAXIMUM = 255;
const SRGB_SPACE = 'srgb';

function readNumber(component: string, percentScale: number): number {
	if (component === 'none') return 0;
	if (component.endsWith('%'))
		return (Number.parseFloat(component) / PERCENT) * percentScale;
	return Number.parseFloat(component);
}

function readAlpha(component: string | undefined): number {
	return component === undefined ? 1 : readNumber(component, 1);
}

function withAlpha(color: OklabColor, alpha: number): OklabColor {
	return { ...color, alpha };
}

function parseRgb(components: readonly string[]): OklabColor {
	const [red, green, blue] = components
		.slice(0, 3)
		.map((component) => readNumber(component, CHANNEL_MAXIMUM));
	return withAlpha(srgbToOklab(red, green, blue), readAlpha(components[3]));
}

function parseColorFunction(components: readonly string[]): OklabColor {
	const [space, ...channels] = components;
	if (space !== SRGB_SPACE)
		throw new UnsupportedComputedColorError(components.join(' '));
	const [red, green, blue] = channels
		.slice(0, 3)
		.map((component) => readNumber(component, 1) * CHANNEL_MAXIMUM);
	return withAlpha(srgbToOklab(red, green, blue), readAlpha(channels[3]));
}

/** The colour of a computed value as browsers serialize it: `rgb()`, `color(srgb ...)`, `oklab()` or `oklch()`. */
export function parseComputedColor(value: string): OklabColor {
	const match = COLOR_FUNCTION.exec(value.trim());
	if (match === null) throw new UnsupportedComputedColorError(value);
	const [, name, body] = match;
	const components = body.split(SEPARATOR);
	if (name === 'rgb' || name === 'rgba') return parseRgb(components);
	if (name === 'color') return parseColorFunction(components);
	const [first, second, third] = components.map((component) =>
		readNumber(component.replace('deg', ''), 1)
	);
	const alpha = readAlpha(components[3]);
	if (name === 'oklab') return { lightness: first, a: second, b: third, alpha };
	return fromOklch({ lightness: first, chroma: second, hue: third, alpha });
}
