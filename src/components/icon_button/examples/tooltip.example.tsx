import { IconButton } from '#components/icon_button/icon_button';

export function TooltipExample() {
	return (
		<div className="flex flex-wrap items-center gap-3">
			<IconButton icon="i-mdi-close" aria-label="Close" tooltip />
			<IconButton icon="i-mdi-cog" aria-label="Settings" tooltip="bottom" />
			<IconButton
				icon="i-mdi-delete"
				aria-label="Delete"
				color="danger"
				tooltip={{ position: 'right', content: 'Removes the item permanently' }}
			/>
			<IconButton
				icon="i-mdi-heart"
				aria-label="Like"
				unstyled
				className="p-2 text-fuchsia-600"
				tooltip
			/>
		</div>
	);
}
