import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { FilterContent } from '#components/popover/examples/filter_content.example';
import { Popover } from '#components/popover/popover';

function openModal(): void {
	void Modal.call({
		title: 'Settings',
		children: (
			<Popover aria-label="Display options" trigger={<Button>Display</Button>}>
				<FilterContent />
			</Popover>
		),
	});
}

export function InModalExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
