import { useState } from 'react';

import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
	{ value: 'c', label: 'Option C' },
];

export function ControlledExample() {
	const [selectedValues, setSelectedValues] = useState<readonly string[]>([
		'b',
	]);

	return (
		<div className="flex flex-col gap-4">
			<CheckboxOptions
				label="Controlled group"
				options={OPTIONS}
				values={selectedValues}
				onChange={setSelectedValues}
			/>
			<p className="text-sm">Selected: {selectedValues.join(', ') || 'none'}</p>
		</div>
	);
}
