import { Combobox } from '#components/combobox/combobox';
import {
	DRINK_OPTIONS,
	matchesIgnoringAccents,
} from '#components/combobox/examples/combobox_fixtures';

export function AccentInsensitiveExample() {
	return (
		<div className="w-80 max-w-full">
			<Combobox
				label="Drink"
				placeholder='Try "cafe"'
				options={DRINK_OPTIONS}
				filterOption={matchesIgnoringAccents}
			/>
		</div>
	);
}
