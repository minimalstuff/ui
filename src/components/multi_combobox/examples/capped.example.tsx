import {
	SORT_OPTIONS,
	isSortOptionDisabled,
} from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function CappedExample() {
	return (
		<div className="w-80 max-w-full">
			<MultiCombobox
				label="Sort by"
				options={SORT_OPTIONS}
				placeholder="Select sort order..."
				maxSelectedValues={2}
				isOptionDisabled={isSortOptionDisabled}
			/>
		</div>
	);
}
