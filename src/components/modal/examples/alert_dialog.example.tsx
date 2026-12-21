import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';

function openModal(): void {
	void Modal.call({
		title: 'Connection lost',
		role: 'alertdialog',
		dismissible: false,
		children: (close) => (
			<>
				The tunnel dropped and could not be restored. Reconnect to continue.
				<ModalFooter>
					<Button size="sm" onClick={close}>
						Reconnect
					</Button>
				</ModalFooter>
			</>
		),
	});
}

export function AlertDialogExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
