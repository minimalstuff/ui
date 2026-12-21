import { Button } from '#components/button/button';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';

function openConfirmation(): void {
	void ConfirmModal.call({
		title: 'Delete item?',
		children: 'This action cannot be undone.',
	});
}

function openModal(): void {
	void Modal.call({
		title: 'Manage item',
		children: <Button onClick={openConfirmation}>Delete…</Button>,
	});
}

export function StackedModalsExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
