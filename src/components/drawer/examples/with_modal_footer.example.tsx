import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { Input } from '#components/input/input';
import { ModalFooter } from '#components/modal/modal_footer';

export function WithModalFooterExample() {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer title="Profile" isOpen={isOpen} onClose={close}>
				<form
					className="space-y-4"
					onSubmit={(event) => event.preventDefault()}
				>
					<Input label="Name" required placeholder="Enter a name" />
					<Input
						label="Email"
						type="email"
						required
						placeholder="you@example.com"
					/>
				</form>
				<ModalFooter>
					<Button variant="subtle" color="neutral" size="sm" onClick={close}>
						Cancel
					</Button>
					<Button size="sm" onClick={close}>
						Save
					</Button>
				</ModalFooter>
			</Drawer>
		</>
	);
}
