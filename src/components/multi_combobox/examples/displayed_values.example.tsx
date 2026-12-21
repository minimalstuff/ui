import { FRUIT_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function DisplayedValuesExample() {
	return (
		<div className="w-80 max-w-full">
			<MultiCombobox
				label="Fruits"
				options={FRUIT_OPTIONS}
				defaultValues={['apple', 'banana', 'orange', 'grape']}
				maxDisplayedValues={3}
			/>
		</div>
	);
}
