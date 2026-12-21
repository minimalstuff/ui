import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';

const ignoreClick = (): void => undefined;

export function UnstyledExample() {
	return (
		<div role="menu" aria-label="Actions" className="w-48">
			<MenuGroup
				label="Theme"
				unstyled
				className="px-4 py-2 text-sm italic text-gray-700 dark:text-gray-300"
			>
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
