import { RadioOptions } from '#components/radio_options/radio_options';

const LANGUAGES = [
	{ value: 'en', label: 'English', lang: 'en' },
	{ value: 'fr', label: 'Français', lang: 'fr' },
];

export function WithLanguagesExample() {
	return <RadioOptions label="Language" options={LANGUAGES} />;
}
