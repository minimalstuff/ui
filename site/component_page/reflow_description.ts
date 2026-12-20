export type DescriptionBlock =
	| { readonly kind: 'paragraph'; readonly text: string }
	| { readonly kind: 'list'; readonly items: readonly string[] };

const LIST_MARKER = '- ';

type Draft = { kind: 'paragraph' | 'list'; lines: string[] };

/** The paragraphs and lists of a JSDoc, its hard line breaks joined back. */
export function reflowDescription(description: string): DescriptionBlock[] {
	const drafts: Draft[] = [];
	let open: Draft | undefined;
	for (const line of description.split('\n').map((raw) => raw.trim())) {
		if (line === '') {
			open = undefined;
		} else if (line.startsWith(LIST_MARKER)) {
			if (open?.kind !== 'list') {
				open = { kind: 'list', lines: [] };
				drafts.push(open);
			}
			open.lines.push(line.slice(LIST_MARKER.length));
		} else if (open) {
			open.lines[open.lines.length - 1] += ` ${line}`;
		} else {
			open = { kind: 'paragraph', lines: [line] };
			drafts.push(open);
		}
	}
	return drafts.map(({ kind, lines }) =>
		kind === 'list' ? { kind, items: lines } : { kind, text: lines.join(' ') }
	);
}
