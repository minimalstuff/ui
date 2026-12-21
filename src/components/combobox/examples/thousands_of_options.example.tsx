import { Combobox } from '#components/combobox/combobox';
import { THOUSANDS_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function ThousandsOfOptionsExample() {
	return (
		<div className="w-80 max-w-full">
			<Combobox
				label="City"
				options={THOUSANDS_OPTIONS}
				optionLabelOverflow="wrap-active"
			/>
		</div>
	);
}
