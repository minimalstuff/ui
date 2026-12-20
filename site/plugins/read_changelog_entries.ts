import type { ChangelogEntry } from '#site/plugins/docs_data_types.ts';

const VERSION_HEADING = /^## \[([^\]]+)\]/;
const KIND_HEADING = /^### (.+)$/;
const ENTRY_START = /^- (.*)$/;
const ENTRY_CONTINUATION = /^\s+(\S.*)$/;

type Section = { version: string; kind: string };

type OpenEntry = Section & { lines: string[] };

function parseEntries(markdown: string): ChangelogEntry[] {
	const entries: OpenEntry[] = [];
	const section: Section = { version: '', kind: '' };
	let isInEntry = false;
	for (const line of markdown.split(/\r?\n/)) {
		const version = VERSION_HEADING.exec(line);
		const kind = KIND_HEADING.exec(line);
		const start = ENTRY_START.exec(line);
		const continuation = ENTRY_CONTINUATION.exec(line);
		if (version) section.version = version[1];
		if (kind) section.kind = kind[1].trim();
		if (start) entries.push({ ...section, lines: [start[1]] });
		if (continuation && isInEntry) {
			entries.at(-1)?.lines.push(continuation[1]);
		}
		isInEntry = Boolean(start) || (isInEntry && Boolean(continuation));
	}
	return entries
		.filter(({ version }) => version !== '')
		.map(({ version, kind, lines }) => ({
			version,
			kind,
			text: lines.join(' '),
		}));
}

/** Whether an entry names the component in code: `` `Button` `` or `` `<Button>` ``. */
function namesComponent(text: string, componentName: string): boolean {
	const mention = new RegExp(`\`<?${componentName}(?![\\w-])[^\`]*\``);
	return mention.test(text);
}

/** The changelog entries about a component, newest first as the file lists them. */
export function readChangelogEntries(
	markdown: string,
	componentName: string
): ChangelogEntry[] {
	return parseEntries(markdown).filter(({ text }) =>
		namesComponent(text, componentName)
	);
}
