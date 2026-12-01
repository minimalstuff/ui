const SAFE_AREA_INSET =
	/env\(\s*safe-area-inset-(?:top|right|bottom|left)\s*\)/g;
const INNERMOST_TOKEN_READ = /var\(--(?:ms|un)-[\w-]+(?:\s*,\s*[^()]*)?\)/g;
const EMPTY_GROUP = /\([\s,+*\d.-]*\)/g;
const MATH_FUNCTION = /\b(?:calc|max|min)(?=\()/g;
const UNITLESS_NUMBER = /(?<![\w.-])-?(?:\d+\.?\d*|\.\d+)(?![\w.%])/g;
const ZERO_LENGTH = /(?<![\w.])0px(?![\w.])/g;
const VIEWPORT_LENGTH =
	/(?<![\w.])\d*\.?\d+(?:dvh|svh|lvh|vh|dvw|vw)(?![\w.])/g;
const FULL_SHARE = /(?<![\w.])100%(?![\w.])/g;
const OPERATOR = /[+*-]/g;
const COMPOSITION_ONLY = /^[\s,()]*$/;

function stripTokenReads(value: string): string {
	let remainder = value;
	let previous = '';
	while (previous !== remainder) {
		previous = remainder;
		remainder = remainder
			.replace(INNERMOST_TOKEN_READ, '')
			.replace(EMPTY_GROUP, '');
	}
	return remainder;
}

/**
 * Whether a length is built from tokens only: spacing steps, `--ms-*` reads,
 * safe-area insets, `calc`/`max`/`min` over them and plain factors. A free
 * length (`1rem`, `4px`) fails. Viewport units and the full share (`100%`) are
 * structural for the dimension class, not for spacing.
 */
export function isLengthExpression(
	value: string,
	options: Readonly<{ allowsViewportUnits: boolean }>
): boolean {
	const withoutSteps = value
		.replace(MATH_FUNCTION, '')
		.replace(SAFE_AREA_INSET, '');
	const withoutViewport = options.allowsViewportUnits
		? withoutSteps.replace(VIEWPORT_LENGTH, '').replace(FULL_SHARE, '')
		: withoutSteps;
	const withoutReads = stripTokenReads(withoutViewport)
		.replace(ZERO_LENGTH, '')
		.replace(UNITLESS_NUMBER, '')
		.replace(OPERATOR, '');
	return COMPOSITION_ONLY.test(withoutReads);
}
