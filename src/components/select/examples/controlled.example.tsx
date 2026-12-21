import { useState } from 'react';
import type { ChangeEvent } from 'react';

import { Select } from '#components/select/select';

const FRUITS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

export function ControlledExample() {
	const [fruit, setFruit] = useState('banana');

	const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
		setFruit(event.target.value);
	};

	return (
		<div className="w-80 max-w-full">
			<Select
				label="Fruit"
				options={FRUITS}
				value={fruit}
				onChange={handleChange}
			/>
		</div>
	);
}
