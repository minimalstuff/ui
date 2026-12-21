import { ContextMenu } from '#components/context_menu/context_menu';
import { FileArea } from '#components/context_menu/examples/file_area.example';
import { MenuItem } from '#components/menu_item/menu_item';

const ignoreClick = (): void => undefined;

export function KeyboardExample() {
	return (
		<ContextMenu
			aria-label="File actions"
			items={
				<>
					<MenuItem icon="i-mdi-pencil" onClick={ignoreClick}>
						Edit
					</MenuItem>
					<MenuItem icon="i-mdi-content-copy" onClick={ignoreClick}>
						Duplicate
					</MenuItem>
					<MenuItem icon="i-mdi-delete" danger onClick={ignoreClick}>
						Delete
					</MenuItem>
				</>
			}
		>
			<FileArea label="File, keyboard" />
		</ContextMenu>
	);
}
