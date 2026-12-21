import { Button } from '#components/button/button';
import { FilterContent } from '#components/popover/examples/filter_content.example';
import { Popover } from '#components/popover/popover';

export function FiltersExample() {
	return (
		<Popover aria-label="Display options" trigger={<Button>Display</Button>}>
			<FilterContent />
		</Popover>
	);
}
