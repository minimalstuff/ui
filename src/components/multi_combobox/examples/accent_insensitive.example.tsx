import {
	DRINK_OPTIONS,
	matchesIgnoringAccents,
} from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';

export function AccentInsensitiveExample() {
	return (
		<div className="w-80 max-w-full">
			<MultiCombobox
				label="Drink"
				options={DRINK_OPTIONS}
				filterOption={matchesIgnoringAccents}
			/>
		</div>
	);
}
