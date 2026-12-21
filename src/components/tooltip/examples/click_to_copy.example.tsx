import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';

export function ClickToCopyExample() {
	return (
		<Tooltip
			content="Click to copy"
			temporaryContent="Copied!"
			showOnClick
			position="bottom"
		>
			<IconButton icon="i-mdi-content-copy" aria-label="Copy link" />
		</Tooltip>
	);
}
