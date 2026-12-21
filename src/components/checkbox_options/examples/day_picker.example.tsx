import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';

const DAYS = [
	{ value: '1', label: 'Lu', accessibleLabel: 'Lundi', lang: 'fr' },
	{ value: '2', label: 'Ma', accessibleLabel: 'Mardi', lang: 'fr' },
	{ value: '3', label: 'Me', accessibleLabel: 'Mercredi', lang: 'fr' },
	{ value: '4', label: 'Je', accessibleLabel: 'Jeudi', lang: 'fr' },
	{ value: '5', label: 'Ve', accessibleLabel: 'Vendredi', lang: 'fr' },
	{ value: '6', label: 'Sa', accessibleLabel: 'Samedi', lang: 'fr' },
	{ value: '7', label: 'Di', accessibleLabel: 'Dimanche', lang: 'fr' },
];

export function DayPickerExample() {
	return (
		<CheckboxOptions
			label="Jours"
			orientation="horizontal"
			defaultValues={['1', '3']}
			options={DAYS}
		/>
	);
}
