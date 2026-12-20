const MARKDOWN_SPAN = /(`[^`]+`|\*\*[^*]+\*\*)/;

const MarkdownPart = ({ part }: { readonly part: string }) => {
	if (part.startsWith('`')) return <code>{part.slice(1, -1)}</code>;
	if (part.startsWith('**')) return <strong>{part.slice(2, -2)}</strong>;
	return part;
};

/** A sentence whose backticked spans are drawn as code, and starred ones in bold. */
export const InlineCode = ({ text }: { readonly text: string }) => (
	<>
		{text.split(MARKDOWN_SPAN).map((part, position) => (
			<MarkdownPart key={`${position}-${part}`} part={part} />
		))}
	</>
);
