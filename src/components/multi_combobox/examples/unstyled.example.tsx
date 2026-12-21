import { FRUIT_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function UnstyledExample() {
	return (
		<div className="w-80 max-w-full">
			<MultiCombobox label="Fruits" options={FRUIT_OPTIONS} unstyled />
		</div>
	);
}
