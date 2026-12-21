import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { Modal } from '#components/modal/modal';

const ignoreClick = (): void => undefined;

function openModal(): void {
	void Modal.call({
		title: 'Item actions',
		children: (
			<Menu
				trigger={
					<IconButton
						icon="i-mdi-dots-vertical"
						aria-label="Options"
						size="sm"
					/>
				}
			>
				<MenuItem icon="i-mdi-arrow-up" onClick={ignoreClick}>
					Move up
				</MenuItem>
				<MenuItem icon="i-mdi-delete" danger onClick={ignoreClick}>
					Delete
				</MenuItem>
			</Menu>
		),
	});
}

export function MenuInModalExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
