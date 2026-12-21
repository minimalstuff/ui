import { MenuItem } from '#components/menu_item/menu_item';

const ignoreClick = (): void => undefined;

export function UnstyledExample() {
	return (
		<div role="menu" aria-label="Actions" className="w-48">
			<MenuItem
				unstyled
				icon="i-mdi-pencil"
				className="rounded-lg bg-indigo-950 px-4 py-2 text-sm text-white hover:bg-indigo-800 focus-visible:bg-indigo-800"
				onClick={ignoreClick}
			>
				Move up
			</MenuItem>
		</div>
	);
}
