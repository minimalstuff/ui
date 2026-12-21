import { RadioOptions } from '#components/radio_options/radio_options';

const THEMES = [
	{ value: 'light', label: 'Light', icon: 'i-mdi-weather-sunny' },
	{ value: 'dark', label: 'Dark', icon: 'i-mdi-weather-night' },
	{ value: 'system', label: 'System', icon: 'i-mdi-laptop' },
];

export function HorizontalWithIconsExample() {
	return (
		<RadioOptions label="Theme" orientation="horizontal" options={THEMES} />
	);
}
