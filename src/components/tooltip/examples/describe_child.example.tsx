import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';

export function DescribeChildExample() {
	return (
		<div className="flex items-center gap-4">
			<Tooltip content="Delete">
				<IconButton icon="i-mdi-delete" aria-label="Delete" />
			</Tooltip>
			<Tooltip content="Removes the item permanently">
				<IconButton icon="i-mdi-delete" aria-label="Remove" />
			</Tooltip>
			<Tooltip content="Archive" describeChild>
				<IconButton icon="i-mdi-archive" aria-label="Archive" />
			</Tooltip>
		</div>
	);
}
