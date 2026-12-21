import { FRUIT_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function WideDropdownExample() {
	return (
		<div className="flex justify-end">
			<div className="w-50">
				<MultiCombobox
					label="Fruit"
					options={FRUIT_OPTIONS}
					dropdownClassName="w-96"
				/>
			</div>
		</div>
	);
}
