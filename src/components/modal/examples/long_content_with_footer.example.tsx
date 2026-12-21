import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';

const PARAGRAPH_COUNT = 50;

function openModal(): void {
	void Modal.call({
		title: 'Long scrollable content with footer',
		children: (
			<>
				{Array.from({ length: PARAGRAPH_COUNT }, (_, index) => (
					<p key={index} className="mb-4">
						Paragraph {index + 1}: Lorem ipsum dolor sit amet, consectetur
						adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
						dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
						exercitation ullamco laboris nisi ut aliquip ex ea commodo
						consequat.
					</p>
				))}
				<ModalFooter>
					<Button variant="subtle" color="neutral" size="sm">
						Cancel
					</Button>
					<Button size="sm">Confirm</Button>
				</ModalFooter>
			</>
		),
	});
}

export function LongContentWithFooterExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
