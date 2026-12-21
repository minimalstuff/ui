type ChangelogItem = {
	/** `Added`, `Changed`, `Fixed`... the heading the item sits under. */
	readonly kind: string;
	readonly text: string;
};

export type ChangelogRelease = {
	readonly version: string;
	readonly date: string | undefined;
	/** The comparison page of the release, when the heading links to it. */
	readonly compareUrl: string | undefined;
	readonly items: readonly ChangelogItem[];
};

const RELEASE_HEADING = /^## \[([^\]]+)\](?:\(([^)\s]+)\))?(?:\s+-\s+(\S+))?/;
const KIND_HEADING = /^### (.+)$/;
const ITEM_START = /^- (.*)$/;
const ITEM_CONTINUATION = /^\s+(\S.*)$/;

type ParseState = {
	readonly releases: readonly ChangelogRelease[];
	readonly kind: string;
	readonly isInItem: boolean;
};

const INITIAL_STATE: ParseState = { releases: [], kind: '', isInItem: false };

function updateLastRelease(
	releases: readonly ChangelogRelease[],
	update: (release: ChangelogRelease) => ChangelogRelease
): readonly ChangelogRelease[] {
	return releases.map((release, position) =>
		position === releases.length - 1 ? update(release) : release
	);
}

function appendToLastItem(
	release: ChangelogRelease,
	line: string
): ChangelogRelease {
	const lastPosition = release.items.length - 1;
	return {
		...release,
		items: release.items.map((item, position) =>
			position === lastPosition
				? { ...item, text: `${item.text} ${line}` }
				: item
		),
	};
}

function readLine(state: ParseState, line: string): ParseState {
	const heading = RELEASE_HEADING.exec(line);
	if (heading) {
		const [, version, compareUrl, date] = heading;
		const release = { version, date, compareUrl, items: [] };
		return {
			releases: [...state.releases, release],
			kind: '',
			isInItem: false,
		};
	}
	const kind = KIND_HEADING.exec(line);
	if (kind) return { ...state, kind: kind[1].trim(), isInItem: false };
	const start = ITEM_START.exec(line);
	if (start && state.releases.length > 0) {
		const item = { kind: state.kind, text: start[1] };
		return {
			...state,
			isInItem: true,
			releases: updateLastRelease(state.releases, (release) => ({
				...release,
				items: [...release.items, item],
			})),
		};
	}
	const continuation = ITEM_CONTINUATION.exec(line);
	if (continuation && state.isInItem) {
		return {
			...state,
			releases: updateLastRelease(state.releases, (release) =>
				appendToLastItem(release, continuation[1])
			),
		};
	}
	return { ...state, isInItem: false };
}

/** The releases of a Keep a Changelog file, newest first as the file lists them. */
export function parseChangelog(markdown: string): ChangelogRelease[] {
	return [...markdown.split(/\r?\n/).reduce(readLine, INITIAL_STATE).releases];
}
