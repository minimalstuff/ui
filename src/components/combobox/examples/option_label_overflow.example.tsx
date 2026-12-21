import { Combobox } from '#components/combobox/combobox';
import { OVERFLOW_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function OptionLabelOverflowExample() {
	return (
		<div className="w-50 max-w-full">
			<Combobox
				label="City"
				options={OVERFLOW_OPTIONS}
				optionLabelOverflow="wrap-active"
			/>
		</div>
	);
}
