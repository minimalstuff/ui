import { THOUSANDS_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function ThousandsOfOptionsExample() {
	return (
		<div className="w-80 max-w-full">
			<MultiCombobox
				label="City"
				options={THOUSANDS_OPTIONS}
				optionLabelOverflow="wrap-active"
			/>
		</div>
	);
}
