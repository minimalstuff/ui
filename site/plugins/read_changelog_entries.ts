import { parseChangelog } from '#site/changelog/parse_changelog.ts';
import type { ChangelogEntry } from '#site/plugins/docs_data_types.ts';

function parseEntries(markdown: string): ChangelogEntry[] {
	return parseChangelog(markdown).flatMap(({ version, items }) =>
		items.map(({ kind, text }) => ({ version, kind, text }))
	);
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
