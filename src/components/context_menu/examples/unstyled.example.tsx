import { ContextMenu } from '#components/context_menu/context_menu';
import { FileArea } from '#components/context_menu/examples/file_area.example';
import { MenuItem } from '#components/menu_item/menu_item';

const ITEM_CLASS_NAME =
	'rounded-lg px-3 py-2 hover:bg-indigo-800 focus-visible:bg-indigo-800';

const ignoreClick = (): void => undefined;

export function UnstyledExample() {
	return (
		<ContextMenu
			unstyled
			aria-label="File actions"
			panelClassName="rounded-xl bg-indigo-950 p-2 text-sm text-white shadow-2xl"
			items={
				<>
					<MenuItem unstyled className={ITEM_CLASS_NAME} onClick={ignoreClick}>
						Edit
					</MenuItem>
					<MenuItem unstyled className={ITEM_CLASS_NAME} onClick={ignoreClick}>
						Duplicate
					</MenuItem>
				</>
			}
		>
			<FileArea label="File, unstyled" />
		</ContextMenu>
	);
}
