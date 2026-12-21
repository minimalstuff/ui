import { Button } from '#components/button/button';
import { ConfirmModal } from '#components/modal/confirm_modal';

const SAVE_DURATION_MS = 800;

async function saveChanges(): Promise<void> {
	await new Promise((resolve) => setTimeout(resolve, SAVE_DURATION_MS));
}

function openConfirmation(): void {
	void ConfirmModal.call({
		title: 'Confirm action',
		children: 'Modal content goes here.',
		onConfirm: saveChanges,
	});
}

export function AsyncConfirmExample() {
	return <Button onClick={openConfirmation}>Open confirm</Button>;
}
