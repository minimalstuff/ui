import { Button } from '#components/button/button';
import { Kbd } from '#components/kbd/kbd';
import { openSearch } from '#site/search/open_search.tsx';
import { useSearchHotkey } from '#site/search/use_search_hotkey.ts';

function preloadSearchPanel(): void {
	void import('#site/search/search_panel.tsx');
}

export function SearchButton() {
	useSearchHotkey();

	return (
		<Button
			variant="outline"
			aria-keyshortcuts="Control+K Meta+K"
			onPointerEnter={preloadSearchPanel}
			onFocus={preloadSearchPanel}
			onClick={() => void openSearch()}
		>
			<span className="flex items-center gap-3">
				Search
				<Kbd>Ctrl K</Kbd>
			</span>
		</Button>
	);
}
