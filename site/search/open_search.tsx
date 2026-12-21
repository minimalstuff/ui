import { Modal } from '#components/modal/modal';

let isSearchOpen = false;

/** Opens the search dialog, loading the search index first so that focus lands in its input. */
export async function openSearch(): Promise<void> {
	if (isSearchOpen) return;
	isSearchOpen = true;
	try {
		const { SearchPanel } = await import('#site/search/search_panel.tsx');
		await Modal.call({
			title: 'Search the docs',
			size: 'lg',
			children: (close) => <SearchPanel close={close} />,
		});
	} finally {
		isSearchOpen = false;
	}
}
