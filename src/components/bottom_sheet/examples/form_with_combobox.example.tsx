import { useState } from 'react';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { ModalFooter } from '#components/modal/modal_footer';

const COUNTRY_OPTIONS = [
	{ value: 'fr', label: 'France' },
	{ value: 'de', label: 'Germany' },
	{ value: 'es', label: 'Spain' },
];

export function FormWithComboboxExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<BottomSheet
				title="Edit address"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				height="auto"
			>
				<div className="space-y-4">
					<Combobox label="Country" options={COUNTRY_OPTIONS} />
					<Input label="Street" />
					<Input label="City" />
				</div>
				<ModalFooter>
					<Button size="sm">Save</Button>
				</ModalFooter>
			</BottomSheet>
		</>
	);
}
