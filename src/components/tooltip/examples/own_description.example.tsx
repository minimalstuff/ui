import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';

export function OwnDescriptionExample() {
	return (
		<div className="flex items-center gap-2">
			<Tooltip content="Delete permanently">
				<IconButton
					icon="i-mdi-delete"
					aria-label="Delete"
					color="danger"
					aria-describedby="delete-hint"
				/>
			</Tooltip>
			<p id="delete-hint">This action cannot be undone</p>
		</div>
	);
}
