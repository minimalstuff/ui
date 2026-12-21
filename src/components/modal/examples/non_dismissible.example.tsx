import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';

function openModal(): void {
	void Modal.call({
		title: 'Complete your setup',
		dismissible: false,
		children: (close) => (
			<>
				This modal cannot be closed via Escape, backdrop click, or the close
				button. Finish the action below to continue.
				<ModalFooter>
					<Button size="sm" onClick={close}>
						Finish setup
					</Button>
				</ModalFooter>
			</>
		),
	});
}

export function NonDismissibleExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
