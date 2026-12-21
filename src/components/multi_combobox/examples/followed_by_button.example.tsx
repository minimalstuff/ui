import { FRUIT_OPTIONS } from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function FollowedByButtonExample() {
	return (
		<div className="flex w-80 max-w-full flex-col gap-3">
			<MultiCombobox label="Fruits" options={FRUIT_OPTIONS} />
			<button type="button">Next</button>
		</div>
	);
}
