import { useState } from 'react';

import { Checkbox } from '#components/checkbox/checkbox';

const SELECT_ALL_ITEMS = ['Email', 'SMS', 'Push'] as const;

export function SelectAllExample() {
	const [selectedItems, setSelectedItems] = useState<readonly string[]>([
		SELECT_ALL_ITEMS[0],
	]);
	const isAllSelected = selectedItems.length === SELECT_ALL_ITEMS.length;
	const isSomeSelected = selectedItems.length > 0 && !isAllSelected;

	const toggleAll = () => {
		setSelectedItems(isAllSelected ? [] : SELECT_ALL_ITEMS);
	};

	const toggleItem = (item: string) => {
		setSelectedItems((previous) =>
			previous.includes(item)
				? previous.filter((selected) => selected !== item)
				: [...previous, item]
		);
	};

	return (
		<div className="flex flex-col gap-2">
			<Checkbox
				label="Select all"
				checked={isAllSelected}
				indeterminate={isSomeSelected}
				onChange={toggleAll}
			/>
			<div className="ml-6 flex flex-col gap-2">
				{SELECT_ALL_ITEMS.map((item) => (
					<Checkbox
						key={item}
						label={item}
						checked={selectedItems.includes(item)}
						onChange={() => toggleItem(item)}
					/>
				))}
			</div>
		</div>
	);
}
