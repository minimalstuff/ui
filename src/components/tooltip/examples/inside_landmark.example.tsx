import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';

export function InsideLandmarkExample() {
	return (
		<section aria-label="Item actions" className="p-4">
			<Tooltip content="Removes the item permanently">
				<IconButton icon="i-mdi-delete" aria-label="Delete" color="danger" />
			</Tooltip>
		</section>
	);
}
