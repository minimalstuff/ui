import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { Textarea } from '#components/textarea/textarea';

function NestedFormContent() {
	return (
		<>
			<div className="space-y-4">
				<Input label="Name" required placeholder="Enter a name" />
				<Input
					label="URL"
					type="url"
					required
					placeholder="https://example.com"
				/>
				<Textarea label="Description" rows={3} />
			</div>
			<ModalFooter>
				<Button variant="subtle" color="neutral" size="sm">
					Cancel
				</Button>
				<Button size="sm">Create</Button>
			</ModalFooter>
		</>
	);
}

function openModal(): void {
	void Modal.call({
		title: 'Create a link',
		size: 'md',
		children: <NestedFormContent />,
	});
}

export function FooterFromNestedComponentExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
