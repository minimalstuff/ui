import { createRef } from 'react';

import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';

const rejectButtonRef = createRef<HTMLButtonElement>();

function openModal(): void {
	void Modal.call({
		title: 'Unknown host',
		initialFocusRef: rejectButtonRef,
		children: (close) => (
			<>
				The host key for 203.0.113.7 is not known. Verify its fingerprint before
				trusting it; focus starts on Reject rather than the first button.
				<ModalFooter>
					<Button variant="subtle" color="neutral" size="sm">
						Copy fingerprint
					</Button>
					<Button
						ref={rejectButtonRef}
						color="danger"
						size="sm"
						onClick={close}
					>
						Reject
					</Button>
					<Button size="sm" onClick={close}>
						Accept
					</Button>
				</ModalFooter>
			</>
		),
	});
}

export function InitialFocusExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
