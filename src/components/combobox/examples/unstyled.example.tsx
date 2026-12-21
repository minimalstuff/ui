import { Combobox } from '#components/combobox/combobox';
import { FRUIT_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function UnstyledExample() {
	return (
		<div className="w-80 max-w-full">
			<Combobox label="Fruit" options={FRUIT_OPTIONS} unstyled />
		</div>
	);
}
