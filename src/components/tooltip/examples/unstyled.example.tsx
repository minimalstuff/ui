import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';

export function UnstyledExample() {
	return (
		<Tooltip
			content="Delete permanently"
			unstyled
			panelClassName="rounded-md border border-indigo-300 bg-indigo-50 px-2 py-1 text-xs text-indigo-950"
		>
			<Button variant="outline" color="neutral">
				Hover me
			</Button>
		</Tooltip>
	);
}
