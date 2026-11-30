export type ClassToken = {
	readonly variants: readonly string[];
	readonly utility: string;
};

const OPENING_BRACKETS = '[(';
const CLOSING_BRACKETS = '])';

/**
 * Splits `dark:hover:ms-bg-primary` into its variants and its utility. A
 * colon inside brackets (`[&:not(.x)]:ms-p-2`, `ms-[color-scheme:light]`)
 * belongs to the arbitrary value.
 */
export function splitClassToken(token: string): ClassToken {
	const parts: string[] = [];
	let depth = 0;
	let partStart = 0;
	for (let index = 0; index < token.length; index++) {
		const character = token[index];
		if (OPENING_BRACKETS.includes(character)) depth++;
		if (CLOSING_BRACKETS.includes(character)) depth--;
		if (character === ':' && depth === 0) {
			parts.push(token.slice(partStart, index));
			partStart = index + 1;
		}
	}
	parts.push(token.slice(partStart));
	return { variants: parts.slice(0, -1), utility: parts[parts.length - 1] };
}
