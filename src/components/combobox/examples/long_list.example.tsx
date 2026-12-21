import { Combobox } from '#components/combobox/combobox';
import { LONG_LIST_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function LongListExample() {
	return (
		<div className="w-80 max-w-full">
			<Combobox label="Option" options={LONG_LIST_OPTIONS} />
		</div>
	);
}
