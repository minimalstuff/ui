import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';

export function OnIconButtonExample() {
	return (
		<Tooltip content="Delete permanently">
			<IconButton icon="i-mdi-delete" aria-label="Delete" color="danger" />
		</Tooltip>
	);
}
