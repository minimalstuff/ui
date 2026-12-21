import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { ConfirmModal } from '#components/modal/confirm_modal';

function askToDiscard(): void {
	void ConfirmModal.call({
		title: 'Discard changes?',
		children: 'Your changes will be lost.',
	});
}

export function WithConfirmModalExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer title="Settings" isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<Button onClick={askToDiscard}>Discard changes…</Button>
			</Drawer>
		</>
	);
}
