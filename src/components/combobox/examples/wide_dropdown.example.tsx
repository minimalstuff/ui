import { Combobox } from '#components/combobox/combobox';
import { FRUIT_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function WideDropdownExample() {
	return (
		<div className="flex justify-end">
			<div className="w-50">
				<Combobox
					label="Fruit"
					options={FRUIT_OPTIONS}
					dropdownClassName="w-96"
				/>
			</div>
		</div>
	);
}
