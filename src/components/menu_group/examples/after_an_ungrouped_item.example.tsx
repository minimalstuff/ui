import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';

const ignoreClick = (): void => undefined;

export function AfterAnUngroupedItemExample() {
	return (
		<div role="menu" aria-label="Actions" className="w-48">
			<MenuItem icon="i-mdi-pencil" onClick={ignoreClick}>
				Rename
			</MenuItem>
			<MenuSeparator />
			<MenuGroup label="Theme">
				<MenuItem icon="i-mdi-white-balance-sunny" onClick={ignoreClick}>
					Light
				</MenuItem>
				<MenuItem icon="i-mdi-weather-night" onClick={ignoreClick}>
					Dark
				</MenuItem>
			</MenuGroup>
		</div>
	);
}
