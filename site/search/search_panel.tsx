import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { releases } from 'virtual:ms-changelog';
import { docsData } from 'virtual:ms-docs-data';
import { themeReference } from 'virtual:ms-theme-reference';

import { Badge } from '#components/badge/badge';
import { Input } from '#components/input/input';
import { toSlug } from '#site/registry/build_navigation.ts';
import { NAVIGATION_ENTRIES } from '#site/registry/site_navigation.ts';
import { handleInternalLinkClick } from '#site/routing/navigate_to.ts';
import { SITE_PAGES } from '#site/routing/site_pages.ts';
import { buildSearchIndex } from '#site/search/build_search_index.ts';
import { searchEntries } from '#site/search/search_entries.ts';

const SEARCH_INDEX = buildSearchIndex({
	pages: SITE_PAGES,
	components: NAVIGATION_ENTRIES,
	docsData,
	themeReference,
	releases,
	toSlug,
});

function describeCount(query: string, count: number): string {
	if (query.trim() === '') return 'Type to search.';
	if (count === 0) return 'No result.';
	return count === 1 ? '1 result.' : `${count} results.`;
}

function moveFocus(
	container: HTMLElement | null,
	input: HTMLInputElement | null,
	from: Element | null,
	step: 1 | -1
): void {
	const stops: (HTMLElement | null)[] = [
		input,
		...(container?.querySelectorAll('a') ?? []),
	];
	const position = stops.findIndex((stop) => stop === from);
	stops[position + step]?.focus();
}

type SearchPanelProps = {
	readonly close: () => void;
};

/** The body of the search dialog: a query, and the pages, components, props, tokens and changelog entries that match. */
export function SearchPanel({ close }: Readonly<SearchPanelProps>) {
	const [query, setQuery] = useState('');
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const statusId = useId();
	const results = useMemo(() => searchEntries(SEARCH_INDEX, query), [query]);

	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();
		moveFocus(
			listRef.current,
			inputRef.current,
			document.activeElement,
			event.key === 'ArrowDown' ? 1 : -1
		);
	};

	return (
		<div className="flex min-w-0 flex-col gap-3">
			<Input
				ref={inputRef}
				type="search"
				label="Search the docs"
				description="Components, props, tokens and changelog entries."
				placeholder="Search components, tokens, slots, changelog"
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				aria-describedby={statusId}
				onKeyDown={handleKeyDown}
			/>
			<output
				id={statusId}
				className="m-0 block text-sm text-[var(--ms-color-ink-muted)]"
			>
				{describeCount(query, results.length)}
			</output>
			<ul
				ref={listRef}
				className="m-0 flex min-w-0 list-none flex-col gap-1 p-0"
			>
				{results.map((entry) => (
					<li
						key={`${entry.kind}-${entry.detail}-${entry.title}`}
						className="min-w-0"
					>
						<a
							href={`${import.meta.env.BASE_URL}${entry.path}`}
							onKeyDown={handleKeyDown}
							onClick={(event) => {
								handleInternalLinkClick(event);
								close();
							}}
							className="flex items-center gap-3 rounded-md px-2 py-2 text-sm no-underline hover:bg-[var(--ms-color-primary-soft)]"
						>
							<Badge color="neutral" size="sm">
								{entry.kind}
							</Badge>
							<span className="sr-only">: </span>
							<span className="min-w-0 flex-1 truncate">{entry.title}</span>
							{entry.detail !== entry.kind && (
								<span className="max-w-[45%] shrink-0 truncate text-[var(--ms-color-ink-muted)]">
									<span className="sr-only">, </span>
									{entry.detail}
								</span>
							)}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
