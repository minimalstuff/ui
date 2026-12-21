import { describe, expect, it } from 'vitest';

import { searchEntries } from '#site/search/search_entries.ts';
import type { SearchEntry } from '#site/search/search_entry.ts';

const ENTRIES: readonly SearchEntry[] = [
	{
		kind: 'Component',
		title: 'Button',
		detail: 'Component',
		path: 'components/button',
	},
	{
		kind: 'Prop',
		title: 'buttonLabel',
		detail: 'Toolbar',
		path: 'components/toolbar#props',
	},
	{
		kind: 'Prop',
		title: 'variant',
		detail: 'Button',
		path: 'components/button#props',
	},
	{
		kind: 'Token',
		title: '--ms-color-primary',
		detail: 'The brand colour',
		path: 'tokens',
	},
];

describe('searchEntries', () => {
	it('should find nothing for an empty query', () => {
		expect(searchEntries(ENTRIES, '   ')).toEqual([]);
	});

	it('should put the entries whose title starts with the query first', () => {
		const titles = searchEntries(ENTRIES, 'button').map(({ title }) => title);

		expect(titles).toEqual(['Button', 'buttonLabel', 'variant']);
	});

	it('should require every word of the query to match', () => {
		const titles = searchEntries(ENTRIES, 'variant button').map(
			({ title }) => title
		);

		expect(titles).toEqual(['variant']);
	});

	it('should match case-insensitively on the detail of an entry', () => {
		const titles = searchEntries(ENTRIES, 'BRAND').map(({ title }) => title);

		expect(titles).toEqual(['--ms-color-primary']);
	});
});
