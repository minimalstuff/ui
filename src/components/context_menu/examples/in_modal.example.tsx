import { Button } from '#components/button/button';
import { ContextMenu } from '#components/context_menu/context_menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';

const MENU_ITEM_COUNT = 8;

const ignoreClick = (): void => undefined;

const MANY_MENU_ITEMS = Array.from({ length: MENU_ITEM_COUNT }, (_, index) => (
	<MenuItem key={index} onClick={ignoreClick}>
		Action {index + 1}
	</MenuItem>
));

function openModal(): void {
	void Modal.call({
		title: 'File area',
		children: (
			<ContextMenu aria-label="File actions" items={MANY_MENU_ITEMS}>
				<section
					// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the area needs to be keyboard focusable so the context menu key reaches it
					tabIndex={0}
					aria-label="File"
					className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-sm"
				>
					Right-click me
				</section>
			</ContextMenu>
		),
	});
}

export function InModalExample() {
	return (
		<>
			<ModalProvider />
			<Button onClick={openModal}>Open modal</Button>
		</>
	);
}
