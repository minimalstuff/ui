import { Button } from '#components/button/button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';

export const TALL_MENU_ITEM_COUNT = 80;

const ignoreClick = (): void => undefined;

export function TallContentExample() {
	return (
		<Menu trigger={<Button>Open</Button>}>
			{Array.from({ length: TALL_MENU_ITEM_COUNT }, (_, index) => (
				<MenuItem key={index} onClick={ignoreClick}>
					Action {index + 1}
				</MenuItem>
			))}
		</Menu>
	);
}
