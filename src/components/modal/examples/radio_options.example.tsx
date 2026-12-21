import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { RadioOptions } from '#components/radio_options/radio_options';

function openModal(): void {
	void Modal.call({
		title: 'Choose a size',
		children: (
			<RadioOptions
				label="Size"
				options={['Small', 'Medium', 'Large']}
				defaultValue="Medium"
			/>
		),
	});
}

export function RadioOptionsExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
