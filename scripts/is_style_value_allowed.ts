import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

const INNERMOST_TOKEN_READ = /var\(--(?:ms|un)-[\w-]+(?:\s*,\s*[^()]*)?\)/g;
const SPACING_STEP = /calc\(\s*var\(--ms-spacing\)\s*\*\s*-?[\d.]+\s*\)/g;
const WIDE_RADIUS = /^(?:calc\(infinity\s*\*\s*1px\)|3\.40282e\+?38px)$/;
const COLOR_KEYWORDS =
	/\b(?:transparent|currentColor|inherit|initial|unset|none|inset)\b/g;
const COLOR_MIX_OPENING = /color-mix\(\s*in (?:oklab|srgb)\s*,/g;
const PERCENTAGE = /[\d.]+%/g;
const TRANSPARENT_HEXADECIMAL = /#0{4}(?:0{4})?/g;
const COMPOSITION_ONLY = /^[\s,()]*$/;
const STRUCTURAL_CONSTANT =
	/^(?:0|0px|none|auto|inherit|initial|unset|normal)$/;
const EFFECT_CONSTANT = /^(?:0|1|none|inherit|initial|unset)$/;
const MOTION_CONSTANT =
	/^(?:-?(?:100|50)%|0|1|-?1|none|linear|infinite|initial|inherit)$/;
const DIMENSION_CONSTANT =
	/^(?:100%|auto|fit-content|min-content|max-content|none|0|0px|100vw|100vh|100dvh|100svh)$/;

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
		.replace(COLOR_MIX_OPENING, '')
		.replace(COLOR_KEYWORDS, '')
		.replace(TRANSPARENT_HEXADECIMAL, '')
		.replace(PERCENTAGE, '');
	return COMPOSITION_ONLY.test(remainder);
}

function isTokenOrConstant(value: string, constant: RegExp): boolean {
	return isTokenComposition(value) || constant.test(value.trim());
}

function isSpacingValue(value: string): boolean {
	const remainder = stripTokenReads(value.replace(SPACING_STEP, ''));
	return COMPOSITION_ONLY.test(remainder) || /^(?:0|auto)$/.test(remainder);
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
		case 'typography':
			return isTokenOrConstant(value, STRUCTURAL_CONSTANT);
		case 'effect':
			return isTokenOrConstant(value, EFFECT_CONSTANT);
		case 'shadow':
			return isTokenOrConstant(value, /^none$/);
		case 'spacing':
			return isSpacingValue(value);
		case 'motion':
			return isTokenOrConstant(value, MOTION_CONSTANT);
		case 'dimension':
			return isSpacingValue(value) || DIMENSION_CONSTANT.test(value.trim());
		case 'structure':
			return true;
	}
}
