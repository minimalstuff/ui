import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { Select } from '#components/select/select';

const ROLE_OPTIONS = [
	{ value: 'admin', label: 'Administrator' },
	{ value: 'user', label: 'User' },
	{ value: 'guest', label: 'Guest' },
];

function openModal(): void {
	void Modal.call({
		title: 'Create user',
		size: 'md',
		children: (
			<>
				<div className="space-y-4">
					<Input label="Name" required placeholder="Enter your name" />
					<Input
						label="Email"
						type="email"
						required
						placeholder="Enter your email"
					/>
					<Select
						label="Role"
						options={ROLE_OPTIONS}
						placeholder="Select a role"
						required
					/>
				</div>
				<ModalFooter>
					<Button variant="subtle" color="neutral" size="sm">
						Cancel
					</Button>
					<Button size="sm">Create</Button>
				</ModalFooter>
			</>
		),
	});
}

export function SmallFormExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
