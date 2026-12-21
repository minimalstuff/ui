import type { MouseEventHandler } from 'react';

const MARKDOWN_SPAN = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/;
const REPOSITORY_BLOB_URL = 'https://github.com/minimalstuff/ui/blob/main/';
const ABSOLUTE_URL = /^[a-z][a-z0-9+.-]*:/i;
const MARKDOWN_LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

function resolveHref(href: string): string {
	return ABSOLUTE_URL.test(href) ? href : `${REPOSITORY_BLOB_URL}${href}`;
}

type InlineCodeProps = {
	readonly text: string;
	/** The path of the page a backticked name leads to, when it has one. */
	readonly findCodePath?: (code: string) => string | undefined;
	/** Follows a link of `findCodePath` inside the site. */
	readonly onCodeLinkClick?: MouseEventHandler<HTMLAnchorElement>;
};

const MarkdownPart = ({
	part,
	findCodePath,
	onCodeLinkClick,
}: Readonly<Omit<InlineCodeProps, 'text'> & { part: string }>) => {
	if (part.startsWith('`')) {
		const code = part.slice(1, -1);
		const path = findCodePath?.(code);
		if (!path) return <code>{code}</code>;
		return (
			<a href={path} onClick={onCodeLinkClick} className="underline">
				<code>{code}</code>
			</a>
		);
	}
	if (part.startsWith('**')) return <strong>{part.slice(2, -2)}</strong>;
	const link = MARKDOWN_LINK.exec(part);
	if (link)
		return (
			<a href={resolveHref(link[2])} className="underline">
				{link[1]}
			</a>
		);
	return part;
};

/** A sentence whose backticked spans are drawn as code, starred ones in bold and `[label](url)` ones as links. */
export const InlineCode = ({
	text,
	findCodePath,
	onCodeLinkClick,
}: Readonly<InlineCodeProps>) => (
	<>
		{text.split(MARKDOWN_SPAN).map((part, position) => (
			<MarkdownPart
				key={`${position}-${part}`}
				part={part}
				findCodePath={findCodePath}
				onCodeLinkClick={onCodeLinkClick}
			/>
		))}
	</>
);
