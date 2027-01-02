import { isLengthExpression } from '#node-scripts/is_length_expression.ts';
import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

const INNERMOST_TOKEN_READ = /var\(--(?:ms|un)-[\w-]+(?:\s*,\s*[^()]*)?\)/g;
/** The opening of a read whose fallback has parentheses of its own, left once the innermost reads are gone. */
const NESTING_TOKEN_READ_OPENING = /var\(--(?:ms|un)-[\w-]+\s*,/g;
const WIDE_RADIUS = /^(?:calc\(infinity\s*\*\s*1px\)|3\.40282e\+?38px)$/;
const COLOR_KEYWORDS =
	/\b(?:transparent|currentColor|CanvasText|canvastext|inherit|initial|unset|none|inset)\b/g;
const COLOR_MIX_OPENING = /color-mix\(\s*in (?:oklab|srgb)\s*,/g;
/** A gradient of token colours is as themeable as the colours themselves. */
const GRADIENT_OPENING = /linear-gradient\(/g;
const PERCENTAGE = /[\d.]+%/g;
const TRANSPARENT_HEXADECIMAL = /#0{4}(?:0{4})?/g;
const COMPOSITION_ONLY = /^[\s,()]*$/;
const STRUCTURAL_CONSTANT =
	/^(?:0|0px|none|auto|inherit|initial|unset|normal)$/;
const EFFECT_CONSTANT = /^(?:0|1|none|inherit|initial|unset)$/;
const MOTION_CONSTANT =
	/^(?:-?(?:100|50)%|0|1|-?1|none|linear|infinite|initial|inherit|-?\d+deg)$/;
const TOAST_TIMER_ANIMATION = /^1s linear ms-[a-z-]+$/;
/** The loops of the spinner ring, as written and as the CSSOM serializes them: their periods are no transition of a theme. */
const SPINNER_RING_ANIMATION =
	/^(?:1s linear(?: 0s)? infinite(?: normal none running)? ms-spin|2s ease-in-out(?: 0s)? infinite(?: normal none running)? ms-pulse)$/;
const SPACING_STEP = /calc\(var\(--ms-spacing\)\s*\*\s*-?[\d.]+\)/g;
/** A font size on the spacing scale: `ms-icon-size-*` makes the `1em` of an app's icon class that length. */
const SINGLE_SPACING_STEP = /^calc\(var\(--ms-spacing\)\s*\*\s*[\d.]+\)$/;
const KEYFRAMES_NAME = /\bms-[a-z-]+\b/g;
const EASING_KEYWORD = /\blinear\b/g;
const BARE_ZERO = /(?<![\w.])0(?![\w.])/g;
const DIMENSION_CONSTANT =
	/^(?:100%|auto|fit-content|min-content|max-content|none|0|0px|1em|100vw|100vh|100dvh|100svh)$/;

function stripTokenReads(value: string): string {
	let remainder = value;
	let previous = '';
	while (previous !== remainder) {
		previous = remainder;
		remainder = remainder.replace(INNERMOST_TOKEN_READ, '');
	}
	return remainder.trim();
}

function isTokenComposition(value: string): boolean {
	return COMPOSITION_ONLY.test(stripTokenReads(value));
}

function isColorValue(value: string): boolean {
	const remainder = stripTokenReads(value)
		.replace(NESTING_TOKEN_READ_OPENING, '(')
		.replace(COLOR_MIX_OPENING, '')
		.replace(GRADIENT_OPENING, '(')
		.replace(COLOR_KEYWORDS, '')
		.replace(TRANSPARENT_HEXADECIMAL, '')
		.replace(PERCENTAGE, '');
	return COMPOSITION_ONLY.test(remainder);
}

function stripWidthArithmetic(value: string): string {
	return value
		.replace(/\bcalc\b/g, '')
		.replace(/[+*]/g, '')
		.replace(/(?<![\w.])-?1(?![\w.])/g, '');
}

function isWidthExpression(value: string, constant: RegExp): boolean {
	if (constant.test(value.trim())) return true;
	return isTokenComposition(stripWidthArithmetic(value));
}

function isShadowValue(value: string): boolean {
	if (/^none$/.test(value.trim())) return true;
	const remainder = stripTokenReads(value)
		.replace(TRANSPARENT_HEXADECIMAL, '')
		.replace(/(?<![\w.])0(?:px)?(?![\w.])/g, '');
	return COMPOSITION_ONLY.test(stripWidthArithmetic(remainder));
}

function isTokenOrConstant(value: string, constant: RegExp): boolean {
	return isTokenComposition(value) || constant.test(value.trim());
}

function isEffectValue(value: string): boolean {
	if (value.startsWith('linear-gradient(')) return isColorValue(value);
	return isTokenOrConstant(value, EFFECT_CONSTANT);
}

/**
 * Tokens, spacing steps (`calc(var(--ms-spacing) * n)`, a structural
 * offset that follows the density), the library's keyframes names, the
 * `linear` keyword and a bare `0`, composed.
 */
function isMotionValue(value: string): boolean {
	if (MOTION_CONSTANT.test(value.trim())) return true;
	if (TOAST_TIMER_ANIMATION.test(value.trim())) return true;
	if (SPINNER_RING_ANIMATION.test(value.trim())) return true;
	const remainder = stripWidthArithmetic(
		stripTokenReads(value.replace(SPACING_STEP, ''))
	)
		.replace(KEYFRAMES_NAME, '')
		.replace(EASING_KEYWORD, '')
		.replace(BARE_ZERO, '');
	return COMPOSITION_ONLY.test(remainder);
}

function isSpacingValue(value: string): boolean {
	return (
		isLengthExpression(value, { allowsViewportUnits: false }) ||
		/^(?:0|auto)$/.test(value.trim())
	);
}

function isDimensionValue(value: string): boolean {
	return (
		isLengthExpression(value, { allowsViewportUnits: true }) ||
		DIMENSION_CONSTANT.test(value.trim())
	);
}

/**
 * Whether a declaration of a class may keep this value (spec 9.1): tokens
 * and the structural constants of its class only, never a free style value.
 * `structure` takes anything.
 */
export function isStyleValueAllowed(
	propertyClass: StylePropertyClass,
	value: string
): boolean {
	switch (propertyClass) {
		case 'color':
			return isColorValue(value);
		case 'radius':
			return (
				isTokenOrConstant(value, /^(?:0|inherit)$/) ||
				WIDE_RADIUS.test(value.trim())
			);
		case 'border-width':
			return isWidthExpression(value, STRUCTURAL_CONSTANT);
		case 'typography':
			return (
				isTokenOrConstant(value, STRUCTURAL_CONSTANT) ||
				SINGLE_SPACING_STEP.test(value.trim())
			);
		case 'effect':
			return isEffectValue(value);
		case 'shadow':
			return isShadowValue(value);
		case 'spacing':
			return isSpacingValue(value);
		case 'motion':
			return isMotionValue(value);
		case 'dimension':
			return isDimensionValue(value);
		case 'structure':
			return true;
	}
}
