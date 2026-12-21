import { OVERFLOW_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function OptionLabelOverflowExample() {
	return (
		<div className="w-50 max-w-full">
			<MultiCombobox
				label="City"
				options={OVERFLOW_OPTIONS}
				optionLabelOverflow="wrap-active"
			/>
		</div>
	);
}
