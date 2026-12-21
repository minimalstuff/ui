export const SITE_PAGE_GROUPS = ['Start', 'Foundations'] as const;

type SitePageGroup = (typeof SITE_PAGE_GROUPS)[number];

export type SitePage = {
	readonly id:
		| 'overview'
		| 'changelog'
		| 'tokens'
		| 'theme-generator'
		| 'principles';
	/** The path under the base of the site, empty for the overview. */
	readonly path: string;
	readonly title: string;
	readonly group: SitePageGroup;
	readonly icon: string;
};

export const SITE_PAGES: readonly SitePage[] = [
	{
		id: 'overview',
		path: '',
		title: 'Overview',
		group: 'Start',
		icon: 'i-mdi-view-grid-outline',
	},
	{
		id: 'changelog',
		path: 'changelog',
		title: 'Changelog',
		group: 'Start',
		icon: 'i-mdi-history',
	},
	{
		id: 'tokens',
		path: 'tokens',
		title: 'Theme tokens',
		group: 'Foundations',
		icon: 'i-mdi-palette-outline',
	},
	{
		id: 'theme-generator',
		path: 'theme-generator',
		title: 'Theme generator',
		group: 'Foundations',
		icon: 'i-mdi-tune-variant',
	},
	{
		id: 'principles',
		path: 'principles',
		title: 'Principles',
		group: 'Foundations',
		icon: 'i-mdi-book-open-variant-outline',
	},
];

export type SitePageId = SitePage['id'];

export function findSitePage(id: SitePageId): SitePage {
	const page = SITE_PAGES.find((candidate) => candidate.id === id);
	if (!page) throw new Error(`Unknown site page: ${id}`);
	return page;
}
