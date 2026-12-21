import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import type { MenuSide } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';

const MENU_ITEM_COUNT = 8;

const ignoreClick = (): void => undefined;

const MANY_MENU_ITEMS = Array.from({ length: MENU_ITEM_COUNT }, (_, index) => (
	<MenuItem key={index} icon="i-mdi-circle-small" onClick={ignoreClick}>
		Action {index + 1}
	</MenuItem>
));

type OptionsMenuProps = {
	side?: MenuSide;
};

export function OptionsMenu({ side }: Readonly<OptionsMenuProps>) {
	return (
		<Menu
			side={side}
			trigger={<IconButton icon="i-mdi-dots-vertical" aria-label="Options" />}
		>
			{MANY_MENU_ITEMS}
		</Menu>
	);
}
