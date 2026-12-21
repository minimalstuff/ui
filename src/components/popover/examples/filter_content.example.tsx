import { RadioOptions } from '#components/radio_options/radio_options';
import { Tabs } from '#components/tabs/tabs';

const ORDER_OPTIONS = ['Newest', 'Oldest', 'Most popular'];

const DENSITY_ITEMS = [
	{ title: 'Compact', content: <p>Compact rows.</p> },
	{ title: 'Comfortable', content: <p>Comfortable rows.</p> },
];

export function FilterContent() {
	return (
		<div className="flex flex-col gap-3">
			<RadioOptions
				label="Order"
				options={ORDER_OPTIONS}
				defaultValue="Newest"
			/>
			<Tabs variant="segmented" items={DENSITY_ITEMS} aria-label="Density" />
		</div>
	);
}
