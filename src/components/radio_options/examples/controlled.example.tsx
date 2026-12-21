import { useState } from 'react';

import { RadioOptions } from '#components/radio_options/radio_options';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
	{ value: 'c', label: 'Option C' },
];

export function ControlledExample() {
	const [selectedValue, setSelectedValue] = useState('b');

	return (
		<div className="flex flex-col gap-4">
			<RadioOptions
				label="Controlled group"
				options={OPTIONS}
				value={selectedValue}
				onChange={setSelectedValue}
			/>
			<p className="text-sm">Selected: {selectedValue}</p>
		</div>
	);
}
