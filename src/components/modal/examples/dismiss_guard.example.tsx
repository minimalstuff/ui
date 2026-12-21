import { useState } from 'react';

import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { useDismissGuard } from '#components/modal/use_dismiss_guard';

const INITIAL_DISPLAY_NAME = 'Ada Lovelace';

function GuardedSettingsForm({ onCancel }: Readonly<{ onCancel: () => void }>) {
	const [displayName, setDisplayName] = useState(INITIAL_DISPLAY_NAME);
	const isDirty = displayName !== INITIAL_DISPLAY_NAME;

	useDismissGuard(
		() =>
			ConfirmModal.call({
				title: 'Discard your changes?',
				confirmLabel: 'Discard',
				confirmColor: 'danger',
			}),
		isDirty
	);

	return (
		<>
			<Input
				label="Display name"
				value={displayName}
				onChange={(event) => setDisplayName(event.target.value)}
			/>
			<ModalFooter>
				<Button variant="subtle" color="neutral" size="sm" onClick={onCancel}>
					Cancel
				</Button>
				<Button size="sm">Save</Button>
			</ModalFooter>
		</>
	);
}

function openModal(): void {
	void Modal.call({
		title: 'Profile',
		children: (close) => <GuardedSettingsForm onCancel={close} />,
	});
}

export function DismissGuardExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
