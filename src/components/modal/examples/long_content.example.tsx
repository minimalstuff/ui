import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';

function openModal(): void {
	void Modal.call({
		title: 'Scrollable content',
		children: (
			<>
				<p className="mb-4">First paragraph.</p>
				<p className="mb-4">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua.
				</p>
				<p className="mb-4">
					Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
					nisi ut aliquip ex ea commodo consequat.
				</p>
				<p className="mb-4">
					Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
					dolore eu fugiat nulla pariatur.
				</p>
				<p>
					Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
					officia deserunt mollit anim id est laborum.
				</p>
			</>
		),
	});
}

export function LongContentExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
