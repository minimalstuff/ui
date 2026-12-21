import type { SearchEntry } from '#site/search/search_entry.ts';

const MAX_RESULTS = 40;
const TITLE_START_SCORE = 3;
const TITLE_MATCH_SCORE = 2;
const DETAIL_MATCH_SCORE = 1;

function scoreEntry(entry: SearchEntry, words: readonly string[]): number {
	const title = entry.title.toLowerCase();
	const detail = entry.detail.toLowerCase();
	const wordScores = words.map((word): number => {
		if (title.startsWith(word)) return TITLE_START_SCORE;
		if (title.includes(word)) return TITLE_MATCH_SCORE;
		if (detail.includes(word)) return DETAIL_MATCH_SCORE;
		return 0;
	});
	if (wordScores.includes(0)) return 0;
	return wordScores.reduce((total, score) => total + score, 0);
}

/** The entries that match every word of the query, the ones whose title starts with it first. */
export function searchEntries(
	entries: readonly SearchEntry[],
	query: string
): SearchEntry[] {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	return entries
		.map((entry) => ({ entry, score: scoreEntry(entry, words) }))
		.filter(({ score }) => score > 0)
		.sort((first, second) => second.score - first.score)
		.slice(0, MAX_RESULTS)
		.map(({ entry }) => entry);
}
