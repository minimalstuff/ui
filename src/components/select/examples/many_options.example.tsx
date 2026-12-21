import { Select } from '#components/select/select';

const COUNTRIES = [
	{ value: 'fr', label: 'France' },
	{ value: 'de', label: 'Germany' },
	{ value: 'es', label: 'Spain' },
	{ value: 'it', label: 'Italy' },
	{ value: 'gb', label: 'United Kingdom' },
	{ value: 'us', label: 'United States' },
];

export function ManyOptionsExample() {
	return (
		<div className="w-80 max-w-full">
			<Select
				label="Country"
				placeholder="Select a country..."
				options={COUNTRIES}
			/>
		</div>
	);
}
