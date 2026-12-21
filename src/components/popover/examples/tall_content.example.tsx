import { Button } from '#components/button/button';
import { Popover } from '#components/popover/popover';

const TALL_CONTENT_HEIGHT_PX = 3000;

export function TallContentExample() {
	return (
		<Popover aria-label="Display options" trigger={<Button>Display</Button>}>
			<div
				className="flex flex-col justify-between"
				style={{ height: TALL_CONTENT_HEIGHT_PX }}
			>
				<button type="button">First action</button>
				<button type="button">Last action</button>
			</div>
		</Popover>
	);
}
