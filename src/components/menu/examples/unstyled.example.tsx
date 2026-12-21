import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';

const ITEM_CLASS_NAME =
	'rounded-lg px-3 py-2 text-sm text-white hover:bg-indigo-800 focus-visible:bg-indigo-800';

const ignoreClick = (): void => undefined;

export function UnstyledExample() {
	return (
		<Menu
			unstyled
			panelClassName="mt-1 min-w-40 rounded-xl bg-indigo-950 p-2 text-white shadow-2xl"
			trigger={<IconButton icon="i-mdi-dots-vertical" aria-label="Options" />}
		>
			<MenuItem unstyled className={ITEM_CLASS_NAME} onClick={ignoreClick}>
				Edit
			</MenuItem>
			<MenuItem unstyled className={ITEM_CLASS_NAME} onClick={ignoreClick}>
				Duplicate
			</MenuItem>
		</Menu>
	);
}
