import { Kbd } from '#components/kbd/kbd';
import { MenuItem } from '#components/menu_item/menu_item';

const ignoreClick = (): void => undefined;

export function ShortcutExample() {
	return (
		<div role="menu" aria-label="Actions" className="w-56">
			<MenuItem
				icon="i-mdi-keyboard"
				trailing={<Kbd size="xs">⌘K</Kbd>}
				onClick={ignoreClick}
			>
				Shortcuts
			</MenuItem>
			<MenuItem icon="i-mdi-palette" trailing="Dark" onClick={ignoreClick}>
				Theme
			</MenuItem>
		</div>
	);
}
