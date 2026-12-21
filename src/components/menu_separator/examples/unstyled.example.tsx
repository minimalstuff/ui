import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';

const ignoreClick = (): void => undefined;

export function UnstyledExample() {
	return (
		<div role="menu" aria-label="Actions" className="w-48">
			<MenuItem icon="i-mdi-pencil" onClick={ignoreClick}>
				Rename
			</MenuItem>
			<MenuSeparator
				unstyled
				className="my-2 border-t border-dashed border-gray-500"
			/>
			<MenuItem icon="i-mdi-delete" danger onClick={ignoreClick}>
				Delete
			</MenuItem>
		</div>
	);
}
