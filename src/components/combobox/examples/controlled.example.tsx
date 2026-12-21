import { useState } from 'react';

import { Combobox } from '#components/combobox/combobox';
import { FRUIT_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function ControlledExample() {
	const [selectedValue, setSelectedValue] = useState('banana');

	return (
		<div className="flex w-80 max-w-full flex-col gap-2">
			<Combobox
				label="Fruit"
				options={FRUIT_OPTIONS}
				value={selectedValue}
				onChange={setSelectedValue}
			/>
			<p className="text-sm">Selected value: {selectedValue || 'none'}</p>
		</div>
	);
}
