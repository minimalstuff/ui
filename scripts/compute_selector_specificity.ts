const ID_WEIGHT = 1_000_000;
const CLASS_WEIGHT = 1_000;
const ESCAPED_CHARACTER = /\\./g;
const STRING_LITERAL = /"[^"]*"|'[^']*'/g;
const FUNCTIONAL_PSEUDO = /:([\w-]+)\(/g;
const ZERO_SPECIFICITY_PSEUDOS = new Set(['where']);
const MAXIMUM_OF_ARGUMENTS_PSEUDOS = new Set(['is', 'not', 'has', 'matches']);
const PSEUDO_ELEMENT = /::[\w-]+|:(?:before|after|first-line|first-letter)\b/g;
const PSEUDO_CLASS = /:(?!:)[\w-]+/g;
const ATTRIBUTE_SELECTOR = /\[[^\]]*\]/g;
const CLASS_SELECTOR = /\.[\w-]+/g;
const ID_SELECTOR = /#[\w-]+/g;
const TYPE_SELECTOR = /(?:^|[\s>+~(,])([a-zA-Z][\w-]*)/g;

function countMatches(value: string, pattern: RegExp): number {
	return value.match(pattern)?.length ?? 0;
}

function splitTopLevel(value: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let start = 0;
	for (const [position, character] of Array.from(value).entries()) {
		if (character === '(') depth += 1;
		if (character === ')') depth -= 1;
		if (character === ',' && depth === 0) {
			parts.push(value.slice(start, position));
			start = position + 1;
		}
	}
	parts.push(value.slice(start));
	return parts;
}

/** The text between the parenthesis opened at `openIndex` and its closing one, with the index after it. */
function readArguments(
	value: string,
	openIndex: number
): { text: string; end: number } {
	let depth = 0;
	for (let position = openIndex; position < value.length; position += 1) {
		if (value[position] === '(') depth += 1;
		if (value[position] === ')') depth -= 1;
		if (depth === 0) {
			return { text: value.slice(openIndex + 1, position), end: position + 1 };
		}
	}
	return { text: value.slice(openIndex + 1), end: value.length };
}

function scoreCompound(selector: string): number {
	const withoutPseudoElements = selector.replace(PSEUDO_ELEMENT, '');
	return (
		countMatches(selector, PSEUDO_ELEMENT) +
		countMatches(withoutPseudoElements, TYPE_SELECTOR)
	);
}

/**
 * The specificity of a selector as one number (ids, then classes, attributes
 * and pseudo-classes, then types and pseudo-elements), enough to order the
 * rules that match one element. `:where()` counts for nothing, `:is()`,
 * `:not()` and `:has()` for their most specific argument.
 */
export function computeSelectorSpecificity(selector: string): number {
	let remainder = selector
		.replace(ESCAPED_CHARACTER, 'x')
		.replace(STRING_LITERAL, '""');
	let score = 0;
	for (;;) {
		FUNCTIONAL_PSEUDO.lastIndex = 0;
		const match = FUNCTIONAL_PSEUDO.exec(remainder);
		if (!match) break;
		const openIndex = match.index + match[0].length - 1;
		const { text, end } = readArguments(remainder, openIndex);
		if (MAXIMUM_OF_ARGUMENTS_PSEUDOS.has(match[1])) {
			score += Math.max(...splitTopLevel(text).map(computeSelectorSpecificity));
		} else if (!ZERO_SPECIFICITY_PSEUDOS.has(match[1])) {
			score += CLASS_WEIGHT;
		}
		remainder = remainder.slice(0, match.index) + remainder.slice(end);
	}
	score += countMatches(remainder, ID_SELECTOR) * ID_WEIGHT;
	score +=
		(countMatches(remainder, CLASS_SELECTOR) +
			countMatches(remainder, ATTRIBUTE_SELECTOR) +
			countMatches(remainder.replace(PSEUDO_ELEMENT, ''), PSEUDO_CLASS)) *
		CLASS_WEIGHT;
	const withoutBrackets = remainder
		.replace(ATTRIBUTE_SELECTOR, '')
		.replace(CLASS_SELECTOR, '')
		.replace(ID_SELECTOR, '');
	return score + scoreCompound(withoutBrackets);
}
