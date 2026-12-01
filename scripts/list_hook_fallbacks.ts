const HOOK_READ_OPENING = /var\(\s*(--ms-[\w-]+)\s*,/g;

type HookFallback = {
	readonly hook: string;
	readonly fallback: string;
};

function readBalancedText(value: string, start: number): string {
	let depth = 1;
	let end = start;
	while (end < value.length && depth > 0) {
		if (value[end] === '(') depth += 1;
		if (value[end] === ')') depth -= 1;
		end += 1;
	}
	return value.slice(start, depth === 0 ? end - 1 : end).trim();
}

/**
 * Every `var(--ms-x, <fallback>)` of a declaration value, nested reads
 * included, with the text of its fallback. A read without a fallback is not
 * listed.
 */
export function listHookFallbacks(value: string): HookFallback[] {
	return Array.from(value.matchAll(HOOK_READ_OPENING), (match) => ({
		hook: match[1],
		fallback: readBalancedText(value, match.index + match[0].length),
	}));
}
