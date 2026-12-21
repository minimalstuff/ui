import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';

const FRUIT_OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

function openModal(): void {
	void Modal.call({
		title: 'Pick a fruit',
		children: (
			<div className="space-y-4">
				<Combobox label="Fruit" options={FRUIT_OPTIONS} />
				<Input label="Notes" />
			</div>
		),
	});
}

export function ComboboxInModalExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
