import { Kbd } from '#components/kbd/kbd';
import { MenuItem } from '#components/menu_item/menu_item';

const ignoreClick = (): void => undefined;

export function SelectedWithShortcutExample() {
	return (
		<div role="menu" aria-label="Theme" className="w-56">
			<MenuItem
				icon="i-mdi-weather-night"
				selected
				trailing={<Kbd size="xs">⌘D</Kbd>}
				onClick={ignoreClick}
			>
				Dark
			</MenuItem>
			<MenuItem
				icon="i-mdi-white-balance-sunny"
				selected={false}
				onClick={ignoreClick}
			>
				Light
			</MenuItem>
		</div>
	);
}
