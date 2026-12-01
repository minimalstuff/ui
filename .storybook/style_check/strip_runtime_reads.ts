/** Replaces each `var(<runtime token>)` or `var(<runtime token>, <fallback>)` by `0`, parentheses balanced. */
export function stripRuntimeReads(
	value: string,
	runtimeTokens: ReadonlySet<string>
): string {
	let remainder = value;
	for (const token of runtimeTokens) {
		for (;;) {
			const start = remainder.search(new RegExp(`var\\(\\s*${token}\\s*[,)]`));
			if (start === -1) break;
			let depth = 0;
			let end = start;
			for (; end < remainder.length; end += 1) {
				if (remainder[end] === '(') depth += 1;
				if (remainder[end] === ')') depth -= 1;
				if (depth === 0) break;
			}
			remainder = `${remainder.slice(0, start)}0${remainder.slice(end + 1)}`;
		}
	}
	return remainder;
}
